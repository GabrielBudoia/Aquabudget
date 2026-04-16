package com.aquabudget.dto.response;

import com.aquabudget.model.enums.ProjectType;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public record ProjectResponse(
        UUID id,
        String name,
        String location,
        ProjectType projectType,
        BigDecimal capacityM3PerDay,
        WaterSourceResponse waterSource,
        List<TechnologyResponse> selectedTechnologies,
        UUID budgetId,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
