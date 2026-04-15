package com.aquabudget.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public record BudgetResponse(
        UUID id,
        UUID projectId,
        List<BudgetLineResponse> lines,
        BigDecimal totalCapex,
        BigDecimal totalAnnualOpex,
        BigDecimal contingencyPercent,
        BigDecimal contingencyAmount,
        BigDecimal grandTotal,
        BigDecimal opexToCapexRatio,
        LocalDateTime calculatedAt
) {
}
