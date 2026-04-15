package com.aquabudget.controller;

import com.aquabudget.dto.request.BudgetCalculateRequest;
import com.aquabudget.dto.request.BudgetExportRequest;
import com.aquabudget.dto.response.BudgetResponse;
import com.aquabudget.mapper.BudgetMapper;
import com.aquabudget.model.Budget;
import com.aquabudget.service.BudgetService;
import com.aquabudget.service.export.BudgetExportService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@Tag(name = "Budget", description = "Budget calculation and export")
public class BudgetController {

    private final BudgetService budgetService;
    private final BudgetMapper budgetMapper;
    private final BudgetExportService exportService;

    @PostMapping("/api/projects/{id}/budget/calculate")
    @Operation(summary = "Calculate project budget",
               description = "Calculates or recalculates CAPEX/OPEX using the parametric cost engine")
    public ResponseEntity<BudgetResponse> calculateBudget(
            @PathVariable UUID id,
            @Valid @RequestBody(required = false) BudgetCalculateRequest request) {

        Budget budget = budgetService.calculateBudget(id, request);
        return ResponseEntity.ok(budgetMapper.toResponse(budget));
    }

    @GetMapping("/api/projects/{id}/budget")
    @Operation(summary = "Get project budget",
               description = "Returns the previously calculated budget for a project")
    public ResponseEntity<BudgetResponse> getBudget(@PathVariable UUID id) {
        Budget budget = budgetService.getBudget(id);
        return ResponseEntity.ok(budgetMapper.toResponse(budget));
    }

    @PostMapping("/api/budget/export/{format}")
    @Operation(summary = "Export budget report",
               description = "Exports the budget as PDF or Excel file")
    public ResponseEntity<byte[]> exportBudget(
            @PathVariable String format,
            @Valid @RequestBody BudgetExportRequest request) {

        Budget budget = budgetService.getBudget(request.projectId());

        return switch (format.toLowerCase()) {
            case "pdf" -> {
                byte[] pdf = exportService.exportPdf(budget);
                yield ResponseEntity.ok()
                        .header(HttpHeaders.CONTENT_DISPOSITION,
                                "attachment; filename=\"aquabudget-report.pdf\"")
                        .contentType(MediaType.APPLICATION_PDF)
                        .body(pdf);
            }
            case "excel" -> {
                byte[] excel = exportService.exportExcel(budget);
                yield ResponseEntity.ok()
                        .header(HttpHeaders.CONTENT_DISPOSITION,
                                "attachment; filename=\"aquabudget-report.xlsx\"")
                        .contentType(MediaType.parseMediaType(
                                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
                        .body(excel);
            }
            default -> ResponseEntity.badRequest().build();
        };
    }
}
