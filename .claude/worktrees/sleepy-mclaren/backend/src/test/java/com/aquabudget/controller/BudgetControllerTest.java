package com.aquabudget.controller;

import com.aquabudget.dto.response.BudgetResponse;
import com.aquabudget.exception.ResourceNotFoundException;
import com.aquabudget.mapper.BudgetMapper;
import com.aquabudget.model.Budget;
import com.aquabudget.model.Project;
import com.aquabudget.model.enums.ProjectType;
import com.aquabudget.service.BudgetService;
import com.aquabudget.service.export.BudgetExportService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(BudgetController.class)
class BudgetControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private BudgetService budgetService;

    @MockitoBean
    private BudgetMapper budgetMapper;

    @MockitoBean
    private BudgetExportService exportService;

    private BudgetResponse buildSampleBudgetResponse() {
        return new BudgetResponse(
                UUID.randomUUID(),
                UUID.randomUUID(),
                List.of(),
                new BigDecimal("4800000.00"),
                new BigDecimal("240000.00"),
                new BigDecimal("15.00"),
                new BigDecimal("720000.00"),
                new BigDecimal("5520000.00"),
                new BigDecimal("5.00"),
                LocalDateTime.now()
        );
    }

    private Budget buildSampleBudget() {
        Project project = Project.builder()
                .id(UUID.randomUUID())
                .name("Test")
                .projectType(ProjectType.MUNICIPAL)
                .capacityM3PerDay(new BigDecimal("10000"))
                .build();

        return Budget.builder()
                .id(UUID.randomUUID())
                .project(project)
                .totalCapex(new BigDecimal("4800000"))
                .totalOpex(new BigDecimal("240000"))
                .contingencyPercent(new BigDecimal("15"))
                .grandTotal(new BigDecimal("5520000"))
                .calculatedAt(LocalDateTime.now())
                .build();
    }

    @Test
    void deve_calcular_orcamento_200() throws Exception {
        UUID projectId = UUID.randomUUID();
        Budget budget = buildSampleBudget();
        when(budgetService.calculateBudget(any(), any())).thenReturn(budget);
        when(budgetMapper.toResponse(any())).thenReturn(buildSampleBudgetResponse());

        mockMvc.perform(post("/api/projects/{id}/budget/calculate", projectId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalCapex").exists())
                .andExpect(jsonPath("$.grandTotal").exists());
    }

    @Test
    void deve_obter_orcamento_200() throws Exception {
        UUID projectId = UUID.randomUUID();
        Budget budget = buildSampleBudget();
        when(budgetService.getBudget(projectId)).thenReturn(budget);
        when(budgetMapper.toResponse(any())).thenReturn(buildSampleBudgetResponse());

        mockMvc.perform(get("/api/projects/{id}/budget", projectId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalCapex").exists());
    }

    @Test
    void deve_retornar_404_orcamento_inexistente() throws Exception {
        UUID projectId = UUID.randomUUID();
        when(budgetService.getBudget(projectId))
                .thenThrow(new ResourceNotFoundException("Budget for project", projectId));

        mockMvc.perform(get("/api/projects/{id}/budget", projectId))
                .andExpect(status().isNotFound());
    }

    @Test
    void deve_exportar_excel() throws Exception {
        UUID projectId = UUID.randomUUID();
        Budget budget = buildSampleBudget();
        when(budgetService.getBudget(projectId)).thenReturn(budget);
        when(exportService.exportExcel(any())).thenReturn(new byte[]{1, 2, 3});

        String body = objectMapper.writeValueAsString(Map.of("projectId", projectId));

        mockMvc.perform(post("/api/budget/export/excel")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(header().string("Content-Disposition", "attachment; filename=\"aquabudget-report.xlsx\""));
    }

    @Test
    void deve_rejeitar_formato_invalido() throws Exception {
        UUID projectId = UUID.randomUUID();
        Budget budget = buildSampleBudget();
        when(budgetService.getBudget(projectId)).thenReturn(budget);

        String body = objectMapper.writeValueAsString(Map.of("projectId", projectId));

        mockMvc.perform(post("/api/budget/export/csv")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }
}
