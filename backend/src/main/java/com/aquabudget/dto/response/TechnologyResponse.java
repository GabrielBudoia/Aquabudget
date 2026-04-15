package com.aquabudget.dto.response;

import com.aquabudget.model.enums.TechnologyCategory;
import com.aquabudget.model.enums.WaterSourceType;

import java.math.BigDecimal;
import java.util.Set;
import java.util.UUID;

public record TechnologyResponse(
        UUID id,
        String name,
        TechnologyCategory category,
        BigDecimal baseCostPerM3PerDay,
        BigDecimal energyKwhPerM3,
        BigDecimal chemicalCostPerM3,
        String description,
        Set<WaterSourceType> applicableSources
) {
}
