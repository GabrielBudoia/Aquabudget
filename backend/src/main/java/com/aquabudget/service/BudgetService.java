package com.aquabudget.service;

import com.aquabudget.dto.request.BudgetCalculateRequest;
import com.aquabudget.exception.BudgetCalculationException;
import com.aquabudget.exception.ResourceNotFoundException;
import com.aquabudget.model.Budget;
import com.aquabudget.model.Project;
import com.aquabudget.repository.BudgetRepository;
import com.aquabudget.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BudgetService {

    private static final Logger log = LoggerFactory.getLogger(BudgetService.class);

    private final ProjectRepository projectRepository;
    private final BudgetRepository budgetRepository;

    @Transactional
    public Budget calculateBudget(UUID projectId, BudgetCalculateRequest request) {
        log.info("[INFO] A calcular orçamento para projeto: {}", projectId);

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", projectId));

        if (project.getSelectedTechnologies() == null || project.getSelectedTechnologies().isEmpty()) {
            throw new BudgetCalculationException(
                    "Project has no technologies selected. Cannot calculate budget.");
        }

        // Parâmetros com defaults
        BigDecimal contingency = request != null && request.contingencyPercent() != null
                ? request.contingencyPercent()
                : BudgetCalculateRequest.DEFAULT_CONTINGENCY;

        BigDecimal electricityRate = request != null && request.electricityRatePerKwh() != null
                ? request.electricityRatePerKwh()
                : BudgetCalculateRequest.DEFAULT_ELECTRICITY_RATE;

        int operatingDays = request != null && request.operatingDaysPerYear() != null
                ? request.operatingDaysPerYear()
                : BudgetCalculateRequest.DEFAULT_OPERATING_DAYS;

        BigDecimal utilization = request != null && request.plantUtilizationFactor() != null
                ? request.plantUtilizationFactor()
                : BudgetCalculateRequest.DEFAULT_UTILIZATION;

        CostEngine engine = new CostEngine(electricityRate, operatingDays, utilization);

        try {
            Budget budget = engine.calculate(project, contingency);

            // Remove orçamento anterior se existir
            budgetRepository.findByProjectId(projectId).ifPresent(existing -> {
                project.setBudget(null);
                budgetRepository.delete(existing);
                budgetRepository.flush();
            });

            budget.setProject(project);
            project.setBudget(budget);

            Budget saved = budgetRepository.save(budget);
            log.info("[INFO] Orçamento calculado: CAPEX=${}, OPEX=${}/ano, Total=${}",
                    saved.getTotalCapex(), saved.getTotalOpex(), saved.getGrandTotal());

            return saved;
        } catch (Exception e) {
            if (e instanceof BudgetCalculationException) throw e;
            throw new BudgetCalculationException("Failed to calculate budget: " + e.getMessage(), e);
        }
    }

    @Transactional(readOnly = true)
    public Budget getBudget(UUID projectId) {
        return budgetRepository.findByProjectId(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Budget for project", projectId));
    }
}
