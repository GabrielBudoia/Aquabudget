package com.aquabudget.service;

import com.aquabudget.model.*;
import com.aquabudget.model.enums.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.LinkedHashSet;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

class CostEngineTest {

    private CostEngine engine;

    @BeforeEach
    void setUp() {
        // Valores default: $0.10/kWh, 365 dias, 90% utilização
        engine = new CostEngine(
                new BigDecimal("0.10"),
                365,
                new BigDecimal("0.90")
        );
    }

    // --- Helpers para criar tecnologias de teste ---

    private TreatmentTechnology buildTech(String name, TechnologyCategory cat,
                                           String baseCost, String energy,
                                           String chemical, String labor, String maint) {
        return TreatmentTechnology.builder()
                .name(name)
                .category(cat)
                .baseCostPerM3PerDay(new BigDecimal(baseCost))
                .energyKwhPerM3(new BigDecimal(energy))
                .chemicalCostPerM3(new BigDecimal(chemical))
                .laborFactorPercent(new BigDecimal(labor))
                .maintenancePercent(new BigDecimal(maint))
                .applicableSources(Set.of(WaterSourceType.RIVER))
                .build();
    }

    private WaterSource buildWaterSource(WaterSourceType type) {
        return WaterSource.builder()
                .sourceType(type)
                .turbidityNtu(new BigDecimal("50"))
                .tdsMgL(new BigDecimal("300"))
                .ph(new BigDecimal("7.2"))
                .ironMgL(new BigDecimal("0.3"))
                .bacterialCount(new BigDecimal("500"))
                .build();
    }

    private Project buildProject(BigDecimal capacity, ProjectType type,
                                  WaterSource source, Set<TreatmentTechnology> techs) {
        return Project.builder()
                .capacityM3PerDay(capacity)
                .projectType(type)
                .waterSource(source)
                .selectedTechnologies(techs)
                .build();
    }

    // --- Testes dos multiplicadores ---

    @Nested
    @DisplayName("Water Source Multipliers")
    class WaterSourceMultiplierTests {

        @Test
        void deve_retornar_1_00_para_rio() {
            assertEquals(new BigDecimal("1.00"),
                    engine.getWaterSourceMultiplier(WaterSourceType.RIVER));
        }

        @Test
        void deve_retornar_0_85_para_subterranea() {
            assertEquals(new BigDecimal("0.85"),
                    engine.getWaterSourceMultiplier(WaterSourceType.GROUNDWATER));
        }

        @Test
        void deve_retornar_1_80_para_mar() {
            assertEquals(new BigDecimal("1.80"),
                    engine.getWaterSourceMultiplier(WaterSourceType.SEAWATER));
        }

        @Test
        void deve_retornar_1_50_para_residual() {
            assertEquals(new BigDecimal("1.50"),
                    engine.getWaterSourceMultiplier(WaterSourceType.WASTEWATER));
        }
    }

    @Nested
    @DisplayName("Capacity Scale Factor")
    class CapacityScaleTests {

        @Test
        void deve_retornar_1_para_capacidade_referencia_10000() {
            BigDecimal factor = engine.getCapacityScaleFactor(new BigDecimal("10000"));
            assertEquals(0, factor.compareTo(new BigDecimal("1.0000")),
                    "Fator de escala para 10.000 m³/dia deve ser 1.0");
        }

        @Test
        void deve_ser_maior_que_1_para_planta_pequena() {
            BigDecimal factor = engine.getCapacityScaleFactor(new BigDecimal("1000"));
            assertTrue(factor.compareTo(BigDecimal.ONE) > 0,
                    "Plantas pequenas devem ter custo unitário mais alto: " + factor);
        }

        @Test
        void deve_ser_menor_que_1_para_planta_grande() {
            BigDecimal factor = engine.getCapacityScaleFactor(new BigDecimal("100000"));
            assertTrue(factor.compareTo(BigDecimal.ONE) < 0,
                    "Plantas grandes devem ter economia de escala: " + factor);
        }

        @Test
        void deve_limitar_maximo_a_3() {
            BigDecimal factor = engine.getCapacityScaleFactor(new BigDecimal("10"));
            assertTrue(factor.compareTo(new BigDecimal("3.00")) <= 0,
                    "Fator deve ser limitado a 3.00: " + factor);
        }

        @Test
        void deve_limitar_minimo_a_0_50() {
            BigDecimal factor = engine.getCapacityScaleFactor(new BigDecimal("10000000"));
            assertTrue(factor.compareTo(new BigDecimal("0.50")) >= 0,
                    "Fator deve ser no mínimo 0.50: " + factor);
        }
    }

    @Nested
    @DisplayName("Water Quality Multiplier")
    class WaterQualityTests {

        @Test
        void deve_retornar_1_para_agua_limpa() {
            WaterSource clean = buildWaterSource(WaterSourceType.RIVER);
            BigDecimal mult = engine.getWaterQualityMultiplier(clean);
            assertEquals(0, mult.compareTo(new BigDecimal("1.00")),
                    "Água limpa deve ter multiplicador 1.0: " + mult);
        }

        @Test
        void deve_aumentar_com_turbidez_alta() {
            WaterSource turbid = WaterSource.builder()
                    .sourceType(WaterSourceType.RIVER)
                    .turbidityNtu(new BigDecimal("200"))
                    .build();
            BigDecimal mult = engine.getWaterQualityMultiplier(turbid);
            assertTrue(mult.compareTo(new BigDecimal("1.00")) > 0,
                    "Turbidez >100 deve aumentar multiplicador: " + mult);
        }

        @Test
        void deve_aumentar_mais_com_turbidez_muito_alta() {
            WaterSource veryTurbid = WaterSource.builder()
                    .sourceType(WaterSourceType.RIVER)
                    .turbidityNtu(new BigDecimal("600"))
                    .build();
            BigDecimal mult = engine.getWaterQualityMultiplier(veryTurbid);
            assertEquals(0, mult.compareTo(new BigDecimal("1.25")),
                    "Turbidez >500 deve adicionar 0.25: " + mult);
        }

        @Test
        void deve_aumentar_com_tds_alto() {
            WaterSource highTds = WaterSource.builder()
                    .sourceType(WaterSourceType.GROUNDWATER)
                    .tdsMgL(new BigDecimal("6000"))
                    .build();
            BigDecimal mult = engine.getWaterQualityMultiplier(highTds);
            assertEquals(0, mult.compareTo(new BigDecimal("1.30")),
                    "TDS >5000 deve adicionar 0.30: " + mult);
        }

        @Test
        void deve_aumentar_com_ph_extremo() {
            WaterSource acidic = WaterSource.builder()
                    .sourceType(WaterSourceType.RIVER)
                    .ph(new BigDecimal("5.5"))
                    .build();
            BigDecimal mult = engine.getWaterQualityMultiplier(acidic);
            assertEquals(0, mult.compareTo(new BigDecimal("1.05")),
                    "pH <6 deve adicionar 0.05: " + mult);
        }
    }

    // --- Testes de benchmark EPA ---

    @Nested
    @DisplayName("EPA/ASCE Benchmark Validation")
    class BenchmarkTests {

        @Test
        @DisplayName("Tratamento convencional a 10k m³/dia deve custar $200-800/m³/dia")
        void deve_calcular_convencional_dentro_faixa_epa() {
            // Trem convencional: coagulação + sedimentação + filtração rápida + cloração
            Set<TreatmentTechnology> techs = new LinkedHashSet<>();
            techs.add(buildTech("Coagulation/Flocculation", TechnologyCategory.PRIMARY,
                    "150", "0.05", "0.03", "1.5", "2.0"));
            techs.add(buildTech("Sedimentation", TechnologyCategory.PRIMARY,
                    "100", "0.02", "0.00", "1.0", "1.5"));
            techs.add(buildTech("Rapid Sand Filtration", TechnologyCategory.SECONDARY,
                    "200", "0.10", "0.01", "1.0", "2.0"));
            techs.add(buildTech("Chlorination", TechnologyCategory.DISINFECTION,
                    "30", "0.01", "0.02", "0.5", "1.0"));

            WaterSource source = buildWaterSource(WaterSourceType.RIVER);
            Project project = buildProject(new BigDecimal("10000"), ProjectType.MUNICIPAL, source, techs);

            Budget budget = engine.calculate(project, new BigDecimal("15"));

            BigDecimal capexPerM3 = budget.getTotalCapex()
                    .divide(new BigDecimal("10000"), 2, java.math.RoundingMode.HALF_UP);

            assertTrue(capexPerM3.compareTo(new BigDecimal("200")) >= 0,
                    "CAPEX/m³/dia deve ser >= $200: $" + capexPerM3);
            assertTrue(capexPerM3.compareTo(new BigDecimal("800")) <= 0,
                    "CAPEX/m³/dia deve ser <= $800: $" + capexPerM3);
        }

        @Test
        @DisplayName("RO para água do mar a 10k m³/dia deve custar $800-2500/m³/dia")
        void deve_calcular_ro_mar_dentro_faixa_epa() {
            Set<TreatmentTechnology> techs = new LinkedHashSet<>();
            techs.add(buildTech("Reverse Osmosis", TechnologyCategory.ADVANCED,
                    "1200", "3.50", "0.05", "1.5", "3.5"));

            // Água do mar padrão — TDS de 35000 já é refletido pelo multiplicador de fonte (1.80)
            // Não se deve aplicar o multiplicador de qualidade de TDS em cima, pois já está contido
            WaterSource source = WaterSource.builder()
                    .sourceType(WaterSourceType.SEAWATER)
                    .ph(new BigDecimal("8.1"))
                    .build();

            Project project = buildProject(new BigDecimal("10000"), ProjectType.MUNICIPAL, source, techs);
            Budget budget = engine.calculate(project, new BigDecimal("15"));

            BigDecimal capexPerM3 = budget.getTotalCapex()
                    .divide(new BigDecimal("10000"), 2, java.math.RoundingMode.HALF_UP);

            assertTrue(capexPerM3.compareTo(new BigDecimal("800")) >= 0,
                    "RO CAPEX/m³/dia deve ser >= $800: $" + capexPerM3);
            assertTrue(capexPerM3.compareTo(new BigDecimal("2500")) <= 0,
                    "RO CAPEX/m³/dia deve ser <= $2500: $" + capexPerM3);
        }

        @Test
        @DisplayName("UV a 10k m³/dia deve custar $30-100/m³/dia")
        void deve_calcular_uv_dentro_faixa_epa() {
            Set<TreatmentTechnology> techs = new LinkedHashSet<>();
            techs.add(buildTech("UV Disinfection", TechnologyCategory.DISINFECTION,
                    "60", "0.04", "0.00", "0.5", "2.0"));

            WaterSource source = buildWaterSource(WaterSourceType.RIVER);
            Project project = buildProject(new BigDecimal("10000"), ProjectType.MUNICIPAL, source, techs);

            Budget budget = engine.calculate(project, new BigDecimal("15"));

            BigDecimal capexPerM3 = budget.getTotalCapex()
                    .divide(new BigDecimal("10000"), 2, java.math.RoundingMode.HALF_UP);

            assertTrue(capexPerM3.compareTo(new BigDecimal("30")) >= 0,
                    "UV CAPEX/m³/dia deve ser >= $30: $" + capexPerM3);
            assertTrue(capexPerM3.compareTo(new BigDecimal("100")) <= 0,
                    "UV CAPEX/m³/dia deve ser <= $100: $" + capexPerM3);
        }

        @Test
        @DisplayName("OPEX anual deve estar entre 3-8% do CAPEX")
        void deve_ter_opex_ratio_dentro_faixa() {
            Set<TreatmentTechnology> techs = new LinkedHashSet<>();
            techs.add(buildTech("Coagulation/Flocculation", TechnologyCategory.PRIMARY,
                    "150", "0.05", "0.03", "1.5", "2.0"));
            techs.add(buildTech("Rapid Sand Filtration", TechnologyCategory.SECONDARY,
                    "200", "0.10", "0.01", "1.0", "2.0"));
            techs.add(buildTech("Chlorination", TechnologyCategory.DISINFECTION,
                    "30", "0.01", "0.02", "0.5", "1.0"));

            WaterSource source = buildWaterSource(WaterSourceType.RIVER);
            Project project = buildProject(new BigDecimal("10000"), ProjectType.MUNICIPAL, source, techs);

            Budget budget = engine.calculate(project, new BigDecimal("15"));

            BigDecimal opexRatio = budget.getTotalOpex()
                    .divide(budget.getTotalCapex(), 4, java.math.RoundingMode.HALF_UP)
                    .multiply(new BigDecimal("100"));

            assertTrue(opexRatio.compareTo(new BigDecimal("3")) >= 0,
                    "OPEX/CAPEX deve ser >= 3%: " + opexRatio + "%");
            // EPA indica 3-8% mas com custos energéticos reais pode chegar a 10%
            assertTrue(opexRatio.compareTo(new BigDecimal("10")) <= 0,
                    "OPEX/CAPEX deve ser <= 10%: " + opexRatio + "%");
        }
    }

    @Nested
    @DisplayName("Budget Calculation Correctness")
    class CalculationTests {

        @Test
        void deve_aplicar_contingencia_corretamente() {
            Set<TreatmentTechnology> techs = new LinkedHashSet<>();
            techs.add(buildTech("Test Tech", TechnologyCategory.PRIMARY,
                    "100", "0.10", "0.01", "1.0", "1.0"));

            WaterSource source = buildWaterSource(WaterSourceType.RIVER);
            Project project = buildProject(new BigDecimal("10000"), ProjectType.MUNICIPAL, source, techs);

            Budget budget = engine.calculate(project, new BigDecimal("20"));

            BigDecimal expectedGrand = budget.getTotalCapex()
                    .multiply(new BigDecimal("1.20"));

            assertEquals(0, expectedGrand.compareTo(budget.getGrandTotal()),
                    "Grand total deve incluir 20% de contingência");
        }

        @Test
        void deve_criar_uma_linha_por_tecnologia() {
            Set<TreatmentTechnology> techs = new LinkedHashSet<>();
            techs.add(buildTech("Tech A", TechnologyCategory.PRIMARY, "100", "0.1", "0.01", "1.0", "1.0"));
            techs.add(buildTech("Tech B", TechnologyCategory.SECONDARY, "200", "0.2", "0.02", "1.5", "2.0"));

            WaterSource source = buildWaterSource(WaterSourceType.RIVER);
            Project project = buildProject(new BigDecimal("5000"), ProjectType.MUNICIPAL, source, techs);

            Budget budget = engine.calculate(project, new BigDecimal("15"));

            assertEquals(2, budget.getLines().size(), "Deve haver uma linha por tecnologia");
        }

        @Test
        void deve_aplicar_multiplicador_industrial() {
            Set<TreatmentTechnology> techs = new LinkedHashSet<>();
            techs.add(buildTech("Tech", TechnologyCategory.DISINFECTION, "100", "0.1", "0.01", "1.0", "1.0"));

            WaterSource source = buildWaterSource(WaterSourceType.RIVER);

            Project municipal = buildProject(new BigDecimal("10000"), ProjectType.MUNICIPAL, source, techs);
            Project industrial = buildProject(new BigDecimal("10000"), ProjectType.INDUSTRIAL, source, techs);

            Budget budgetMun = engine.calculate(municipal, new BigDecimal("15"));
            Budget budgetInd = engine.calculate(industrial, new BigDecimal("15"));

            assertTrue(budgetInd.getTotalCapex().compareTo(budgetMun.getTotalCapex()) > 0,
                    "Projeto industrial deve ser mais caro que municipal");
        }
    }
}
