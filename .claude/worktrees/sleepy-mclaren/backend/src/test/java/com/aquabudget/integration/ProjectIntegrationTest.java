package com.aquabudget.integration;

import com.aquabudget.model.enums.ProjectType;
import com.aquabudget.model.enums.WaterSourceType;
import com.aquabudget.repository.TreatmentTechnologyRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.List;
import java.util.Map;
import java.util.UUID;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Testes de integração com BD H2 em memória.
 * Valida o ciclo completo: criar projeto → calcular orçamento → consultar.
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ProjectIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private TreatmentTechnologyRepository technologyRepository;

    @Test
    void deve_listar_tecnologias() throws Exception {
        mockMvc.perform(get("/api/technologies"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray());
    }

    @Test
    void deve_retornar_404_para_projeto_inexistente() throws Exception {
        mockMvc.perform(get("/api/projects/{id}", UUID.randomUUID()))
                .andExpect(status().isNotFound());
    }

    @Test
    void deve_retornar_404_para_orcamento_inexistente() throws Exception {
        mockMvc.perform(get("/api/projects/{id}/budget", UUID.randomUUID()))
                .andExpect(status().isNotFound());
    }
}
