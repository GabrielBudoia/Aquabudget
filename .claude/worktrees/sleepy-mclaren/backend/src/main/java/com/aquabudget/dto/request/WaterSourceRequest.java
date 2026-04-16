package com.aquabudget.dto.request;

import com.aquabudget.model.enums.WaterSourceType;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public record WaterSourceRequest(
        @NotNull(message = "Source type is required")
        WaterSourceType sourceType,

        BigDecimal turbidityNtu,

        BigDecimal tdsMgL,

        @DecimalMin(value = "0", message = "pH must be >= 0")
        @DecimalMax(value = "14", message = "pH must be <= 14")
        BigDecimal ph,

        BigDecimal hardnessMgL,

        BigDecimal ironMgL,

        BigDecimal manganeseMgL,

        BigDecimal bacterialCount,

        BigDecimal temperature
) {
}
