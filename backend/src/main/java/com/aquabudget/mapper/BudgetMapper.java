package com.aquabudget.mapper;

import com.aquabudget.dto.response.BudgetLineResponse;
import com.aquabudget.dto.response.BudgetResponse;
import com.aquabudget.model.Budget;
import com.aquabudget.model.BudgetLine;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Mapper(componentModel = "spring")
public interface BudgetMapper {

    @Mapping(target = "projectId", source = "project.id")
    @Mapping(target = "totalAnnualOpex", source = "totalOpex")
    @Mapping(target = "contingencyAmount", expression = "java(calculateContingencyAmount(budget))")
    @Mapping(target = "opexToCapexRatio", expression = "java(calculateOpexRatio(budget))")
    BudgetResponse toResponse(Budget budget);

    @Mapping(target = "technologyName", source = "technology.name")
    @Mapping(target = "technologyCategory", source = "technology.category")
    @Mapping(target = "subtotalCapex", source = "subtotal")
    BudgetLineResponse toLineResponse(BudgetLine line);

    List<BudgetLineResponse> toLineResponseList(List<BudgetLine> lines);

    default BigDecimal calculateContingencyAmount(Budget budget) {
        if (budget.getTotalCapex() == null || budget.getContingencyPercent() == null) {
            return BigDecimal.ZERO;
        }
        return budget.getTotalCapex()
                .multiply(budget.getContingencyPercent())
                .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);
    }

    default BigDecimal calculateOpexRatio(Budget budget) {
        if (budget.getTotalCapex() == null || budget.getTotalOpex() == null
                || budget.getTotalCapex().compareTo(BigDecimal.ZERO) == 0) {
            return BigDecimal.ZERO;
        }
        return budget.getTotalOpex()
                .divide(budget.getTotalCapex(), 4, RoundingMode.HALF_UP)
                .multiply(new BigDecimal("100"))
                .setScale(2, RoundingMode.HALF_UP);
    }
}
