package com.aquabudget.dto.response;

import com.aquabudget.model.enums.BudgetCategory;
import com.aquabudget.model.enums.TechnologyCategory;

import java.math.BigDecimal;
import java.util.UUID;

public record BudgetLineResponse(
        UUID id,
        String technologyName,
        TechnologyCategory technologyCategory,
        BigDecimal quantity,
        BigDecimal unitCost,
        BigDecimal subtotalCapex,
        BigDecimal annualOpex,
        BudgetCategory category
) {
}
