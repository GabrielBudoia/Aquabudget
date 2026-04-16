package com.aquabudget.dto.request;

import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record BudgetExportRequest(
        @NotNull(message = "Project ID is required")
        UUID projectId
) {
}
