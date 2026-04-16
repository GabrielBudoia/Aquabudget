package com.aquabudget.service;

import com.aquabudget.model.*;
import com.aquabudget.model.enums.BudgetCategory;
import com.aquabudget.model.enums.ProjectType;
import com.aquabudget.model.enums.WaterSourceType;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.math.BigDecimal;
import java.math.MathContext;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.Map;

/**
 * Motor de cálculo paramétrico de custos para ETAs.
 * Classe pura sem dependências Spring — testável isoladamente.
 */
public class CostEngine {

    private static final Logger log = LoggerFactory.getLogger(CostEngine.class);

    // Capacidade de referência para o fator de escala (EPA cost curves)
    private static final BigDecimal REFERENCE_CAPACITY = new BigDecimal("10000");
    private static final double SCALE_EXPONENT = 0.65;
    private static final BigDecimal SCALE_FACTOR_MIN = new BigDecimal("0.50");
    private static final BigDecimal SCALE_FACTOR_MAX = new BigDecimal("3.00");

    // Multiplicadores por fonte de água
    private static final Map<WaterSourceType, BigDecimal> WATER_SOURCE_MULTIPLIERS = Map.of(
            WaterSourceType.RIVER, new BigDecimal("1.00"),
            WaterSourceType.GROUNDWATER, new BigDecimal("0.85"),
            WaterSourceType.SEAWATER, new BigDecimal("1.80"),
            WaterSourceType.WASTEWATER, new BigDecimal("1.50")
    );

    // Multiplicadores por tipo de projeto
    private static final Map<ProjectType, BigDecimal> PROJECT_TYPE_MULTIPLIERS = Map.of(
            ProjectType.MUNICIPAL, new BigDecimal("1.00"),
            ProjectType.INDUSTRIAL, new BigDecimal("1.15")
    );

    private final BigDecimal electricityRatePerKwh;
    private final int operatingDaysPerYear;
    private final BigDecimal plantUtilizationFactor;

    public CostEngine(BigDecimal electricityRatePerKwh, int operatingDaysPerYear,
                       BigDecimal plantUtilizationFactor) {
        this.electricityRatePerKwh = electricityRatePerKwh;
        this.operatingDaysPerYear = operatingDaysPerYear;
        this.plantUtilizationFactor = plantUtilizationFactor;
    }

    /**
     * Calcula o orçamento completo para um projeto.
     */
    public Budget calculate(Project project, BigDecimal contingencyPercent) {
        Budget budget = Budget.builder()
                .project(project)
                .contingencyPercent(contingencyPercent)
                .calculatedAt(LocalDateTime.now())
                .build();

        BigDecimal capacity = project.getCapacityM3PerDay();
        WaterSource waterSource = project.getWaterSource();

        BigDecimal sourceMultiplier = getWaterSourceMultiplier(waterSource.getSourceType());
        BigDecimal scaleFactor = getCapacityScaleFactor(capacity);
        BigDecimal qualityMultiplier = getWaterQualityMultiplier(waterSource);
        BigDecimal typeMultiplier = getProjectTypeMultiplier(project.getProjectType());

        log.debug("[DEBUG] Multiplicadores — fonte: {}, escala: {}, qualidade: {}, tipo: {}",
                sourceMultiplier, scaleFactor, qualityMultiplier, typeMultiplier);

        BigDecimal totalCapex = BigDecimal.ZERO;
        BigDecimal totalOpex = BigDecimal.ZERO;

        for (TreatmentTechnology tech : project.getSelectedTechnologies()) {
            // CAPEX por linha
            BigDecimal effectiveCost = tech.getBaseCostPerM3PerDay()
                    .multiply(sourceMultiplier)
                    .multiply(scaleFactor)
                    .multiply(qualityMultiplier)
                    .multiply(typeMultiplier)
                    .setScale(2, RoundingMode.HALF_UP);

            BigDecimal lineSubtotal = effectiveCost.multiply(capacity)
                    .setScale(2, RoundingMode.HALF_UP);

            // OPEX anual por linha
            BigDecimal dailyCapacity = capacity.multiply(plantUtilizationFactor);
            BigDecimal opDays = new BigDecimal(operatingDaysPerYear);

            BigDecimal annualEnergy = tech.getEnergyKwhPerM3()
                    .multiply(dailyCapacity)
                    .multiply(opDays)
                    .multiply(electricityRatePerKwh)
                    .setScale(2, RoundingMode.HALF_UP);

            BigDecimal annualChemicals = tech.getChemicalCostPerM3()
                    .multiply(dailyCapacity)
                    .multiply(opDays)
                    .setScale(2, RoundingMode.HALF_UP);

            BigDecimal annualLabor = lineSubtotal
                    .multiply(tech.getLaborFactorPercent())
                    .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);

            BigDecimal annualMaintenance = lineSubtotal
                    .multiply(tech.getMaintenancePercent())
                    .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);

            BigDecimal lineOpex = annualEnergy
                    .add(annualChemicals)
                    .add(annualLabor)
                    .add(annualMaintenance);

            BudgetLine line = BudgetLine.builder()
                    .technology(tech)
                    .quantity(capacity)
                    .unitCost(effectiveCost)
                    .subtotal(lineSubtotal)
                    .annualOpex(lineOpex)
                    .category(BudgetCategory.CAPEX)
                    .build();

            budget.addLine(line);

            totalCapex = totalCapex.add(lineSubtotal);
            totalOpex = totalOpex.add(lineOpex);

            log.debug("[DEBUG] Tecnologia '{}': custo efetivo={}/m³/dia, subtotal CAPEX={}, OPEX anual={}",
                    tech.getName(), effectiveCost, lineSubtotal, lineOpex);
        }

        BigDecimal contingencyAmount = totalCapex
                .multiply(contingencyPercent)
                .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);

        BigDecimal grandTotal = totalCapex.add(contingencyAmount);

        budget.setTotalCapex(totalCapex);
        budget.setTotalOpex(totalOpex);
        budget.setGrandTotal(grandTotal);

        validateBudget(budget, project);

        return budget;
    }

    /**
     * Multiplicador por fonte de água bruta.
     */
    public BigDecimal getWaterSourceMultiplier(WaterSourceType sourceType) {
        return WATER_SOURCE_MULTIPLIERS.getOrDefault(sourceType, BigDecimal.ONE);
    }

    /**
     * Fator de escala baseado na capacidade (economia de escala — curvas EPA).
     * Usa expoente 0.65 com capacidade de referência de 10.000 m³/dia.
     */
    public BigDecimal getCapacityScaleFactor(BigDecimal capacity) {
        if (capacity.compareTo(BigDecimal.ZERO) <= 0) {
            return BigDecimal.ONE;
        }

        double ratio = REFERENCE_CAPACITY.doubleValue() / capacity.doubleValue();
        double factor = Math.pow(ratio, SCALE_EXPONENT);

        BigDecimal result = new BigDecimal(factor, new MathContext(6));

        // Clamp entre min e max
        if (result.compareTo(SCALE_FACTOR_MIN) < 0) {
            result = SCALE_FACTOR_MIN;
        } else if (result.compareTo(SCALE_FACTOR_MAX) > 0) {
            result = SCALE_FACTOR_MAX;
        }

        return result.setScale(4, RoundingMode.HALF_UP);
    }

    /**
     * Multiplicador baseado na qualidade da água bruta.
     * Água com mais contaminantes exige tratamento mais robusto.
     */
    public BigDecimal getWaterQualityMultiplier(WaterSource source) {
        BigDecimal multiplier = BigDecimal.ONE;

        if (source.getTurbidityNtu() != null) {
            if (source.getTurbidityNtu().compareTo(new BigDecimal("500")) > 0) {
                multiplier = multiplier.add(new BigDecimal("0.25"));
            } else if (source.getTurbidityNtu().compareTo(new BigDecimal("100")) > 0) {
                multiplier = multiplier.add(new BigDecimal("0.15"));
            }
        }

        if (source.getTdsMgL() != null) {
            if (source.getTdsMgL().compareTo(new BigDecimal("5000")) > 0) {
                multiplier = multiplier.add(new BigDecimal("0.30"));
            } else if (source.getTdsMgL().compareTo(new BigDecimal("1000")) > 0) {
                multiplier = multiplier.add(new BigDecimal("0.10"));
            }
        }

        if (source.getPh() != null) {
            if (source.getPh().compareTo(new BigDecimal("6.0")) < 0
                    || source.getPh().compareTo(new BigDecimal("9.0")) > 0) {
                multiplier = multiplier.add(new BigDecimal("0.05"));
            }
        }

        if (source.getIronMgL() != null) {
            if (source.getIronMgL().compareTo(new BigDecimal("1.0")) > 0) {
                multiplier = multiplier.add(new BigDecimal("0.05"));
            }
        }

        if (source.getBacterialCount() != null) {
            if (source.getBacterialCount().compareTo(new BigDecimal("10000")) > 0) {
                multiplier = multiplier.add(new BigDecimal("0.10"));
            }
        }

        return multiplier.setScale(2, RoundingMode.HALF_UP);
    }

    /**
     * Multiplicador por tipo de projeto.
     */
    public BigDecimal getProjectTypeMultiplier(ProjectType projectType) {
        return PROJECT_TYPE_MULTIPLIERS.getOrDefault(projectType, BigDecimal.ONE);
    }

    /**
     * Validações de plausibilidade do orçamento calculado.
     */
    private void validateBudget(Budget budget, Project project) {
        BigDecimal capacity = project.getCapacityM3PerDay();

        if (budget.getTotalCapex() != null && capacity.compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal capexPerM3 = budget.getTotalCapex()
                    .divide(capacity, 2, RoundingMode.HALF_UP);

            log.info("[INFO] CAPEX por m³/dia: ${}", capexPerM3);

            if (budget.getTotalOpex() != null && budget.getTotalCapex().compareTo(BigDecimal.ZERO) > 0) {
                BigDecimal opexRatio = budget.getTotalOpex()
                        .divide(budget.getTotalCapex(), 4, RoundingMode.HALF_UP)
                        .multiply(new BigDecimal("100"));

                log.info("[INFO] Rácio OPEX/CAPEX anual: {}%", opexRatio.setScale(2, RoundingMode.HALF_UP));

                if (opexRatio.compareTo(new BigDecimal("3")) < 0) {
                    log.warn("[WARN] Rácio OPEX/CAPEX ({}) abaixo do esperado (3-8%). Verificar parâmetros de energia/mão-de-obra.", opexRatio);
                } else if (opexRatio.compareTo(new BigDecimal("8")) > 0) {
                    log.warn("[WARN] Rácio OPEX/CAPEX ({}) acima do esperado (3-8%). Possíveis custos energéticos elevados.", opexRatio);
                }
            }
        }

        // Verifica se há tecnologia de desinfeção selecionada
        boolean hasDisinfection = project.getSelectedTechnologies().stream()
                .anyMatch(t -> t.getCategory() == com.aquabudget.model.enums.TechnologyCategory.DISINFECTION);

        if (!hasDisinfection) {
            log.warn("[WARN] Nenhuma tecnologia de desinfeção selecionada. Verifique se é intencional.");
        }
    }
}
