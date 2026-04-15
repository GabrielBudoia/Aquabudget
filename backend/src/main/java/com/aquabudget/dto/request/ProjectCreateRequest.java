package com.aquabudget.dto.request;

import com.aquabudget.model.enums.ProjectType;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;
import java.util.Set;
import java.util.UUID;

public record ProjectCreateRequest(
        @NotBlank(message = "Project name is required")
        String name,

        String location,

        @NotNull(message = "Project type is required")
        ProjectType projectType,

        @NotNull(message = "Capacity is required")
        @Positive(message = "Capacity must be positive")
        BigDecimal capacityM3PerDay,

        @NotNull(message = "Water source is required")
        @Valid
        WaterSourceRequest waterSource,

        @NotEmpty(message = "At least one technology must be selected")
        Set<UUID> selectedTechnologyIds
) {
}
