package com.aquabudget.dto.response;

import com.aquabudget.model.enums.WaterSourceType;

import java.math.BigDecimal;
import java.util.UUID;

public record WaterSourceResponse(
        UUID id,
        WaterSourceType sourceType,
        BigDecimal turbidityNtu,
        BigDecimal tdsMgL,
        BigDecimal ph,
        BigDecimal hardnessMgL,
        BigDecimal ironMgL,
        BigDecimal manganeseMgL,
        BigDecimal bacterialCount,
        BigDecimal temperature
) {
}
