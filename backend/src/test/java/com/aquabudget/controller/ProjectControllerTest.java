package com.aquabudget.controller;

import com.aquabudget.dto.response.ProjectResponse;
import com.aquabudget.exception.GlobalExceptionHandler;
import com.aquabudget.exception.ResourceNotFoundException;
import com.aquabudget.mapper.ProjectMapper;
import com.aquabudget.model.Project;
import com.aquabudget.model.WaterSource;
import com.aquabudget.model.enums.ProjectType;
import com.aquabudget.model.enums.WaterSourceType;
import com.aquabudget.service.ProjectService;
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
import java.util.Set;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ProjectController.class)
class ProjectControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private ProjectService projectService;

    @MockitoBean
    private ProjectMapper projectMapper;

    private Project buildSampleProject() {
        return Project.builder()
                .id(UUID.randomUUID())
                .name("Test WTP")
                .location("Test City")
                .projectType(ProjectType.MUNICIPAL)
                .capacityM3PerDay(new BigDecimal("10000"))
                .waterSource(WaterSource.builder()
                        .id(UUID.randomUUID())
                        .sourceType(WaterSourceType.RIVER)
                        .build())
                .selectedTechnologies(Set.of())
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .build();
    }

    private ProjectResponse buildSampleResponse(UUID id) {
        return new ProjectResponse(id, "Test WTP", "Test City",
                ProjectType.MUNICIPAL, new BigDecimal("10000"),
                null, List.of(), null,
                LocalDateTime.now(), LocalDateTime.now());
    }

    @Test
    void deve_criar_projeto_201() throws Exception {
        Project project = buildSampleProject();
        when(projectService.createProject(any())).thenReturn(project);
        when(projectMapper.toResponse(any())).thenReturn(buildSampleResponse(project.getId()));

        String body = objectMapper.writeValueAsString(Map.of(
                "name", "Test WTP",
                "projectType", "MUNICIPAL",
                "capacityM3PerDay", 10000,
                "waterSource", Map.of("sourceType", "RIVER"),
                "selectedTechnologyIds", List.of(UUID.randomUUID())
        ));

        mockMvc.perform(post("/api/projects")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Test WTP"));
    }

    @Test
    void deve_rejeitar_projeto_sem_nome_400() throws Exception {
        String body = objectMapper.writeValueAsString(Map.of(
                "projectType", "MUNICIPAL",
                "capacityM3PerDay", 10000,
                "waterSource", Map.of("sourceType", "RIVER"),
                "selectedTechnologyIds", List.of(UUID.randomUUID())
        ));

        mockMvc.perform(post("/api/projects")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void deve_rejeitar_projeto_sem_tecnologias_400() throws Exception {
        String body = objectMapper.writeValueAsString(Map.of(
                "name", "Test",
                "projectType", "MUNICIPAL",
                "capacityM3PerDay", 10000,
                "waterSource", Map.of("sourceType", "RIVER"),
                "selectedTechnologyIds", List.of()
        ));

        mockMvc.perform(post("/api/projects")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void deve_obter_projeto_200() throws Exception {
        UUID id = UUID.randomUUID();
        Project project = buildSampleProject();
        when(projectService.getProject(id)).thenReturn(project);
        when(projectMapper.toResponse(any())).thenReturn(buildSampleResponse(id));

        mockMvc.perform(get("/api/projects/{id}", id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(id.toString()));
    }

    @Test
    void deve_retornar_404_projeto_inexistente() throws Exception {
        UUID id = UUID.randomUUID();
        when(projectService.getProject(id))
                .thenThrow(new ResourceNotFoundException("Project", id));

        mockMvc.perform(get("/api/projects/{id}", id))
                .andExpect(status().isNotFound());
    }
}
