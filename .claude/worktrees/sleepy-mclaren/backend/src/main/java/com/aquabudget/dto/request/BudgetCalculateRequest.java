package com.aquabudget.dto.request;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

import java.math.BigDecimal;

public record BudgetCalculateRequest(
        @DecimalMin(value = "0", message = "Contingency must be >= 0%")
        @DecimalMax(value = "50", message = "Contingency must be <= 50%")
        BigDecimal contingencyPercent,

        @DecimalMin(value = "0.01", message = "Electricity rate must be positive")
        BigDecimal electricityRatePerKwh,

        @Min(value = 1, message = "Operating days must be >= 1")
        @Max(value = 366, message = "Operating days must be <= 366")
        Integer operatingDaysPerYear,

        @DecimalMin(value = "0.1", message = "Utilization factor must be >= 0.1")
        @DecimalMax(value = "1.0", message = "Utilization factor must be <= 1.0")
        BigDecimal plantUtilizationFactor
) {
    // Valores default aplicados no serviço
    public static final BigDecimal DEFAULT_CONTINGENCY = new BigDecimal("15.00");
    public static final BigDecimal DEFAULT_ELECTRICITY_RATE = new BigDecimal("0.10");
    public static final int DEFAULT_OPERATING_DAYS = 365;
    public static final BigDecimal DEFAULT_UTILIZATION = new BigDecimal("0.90");
}
