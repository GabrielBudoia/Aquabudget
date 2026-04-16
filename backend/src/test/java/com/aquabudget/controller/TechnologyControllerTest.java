package com.aquabudget.controller;

import com.aquabudget.mapper.TechnologyMapper;
import com.aquabudget.model.TreatmentTechnology;
import com.aquabudget.model.enums.TechnologyCategory;
import com.aquabudget.model.enums.WaterSourceType;
import com.aquabudget.service.TechnologyService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(TechnologyController.class)
class TechnologyControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private TechnologyService technologyService;

    @MockitoBean
    private TechnologyMapper technologyMapper;

    private TreatmentTechnology buildSampleTech() {
        return TreatmentTechnology.builder()
                .id(UUID.randomUUID())
                .name("Chlorination")
                .category(TechnologyCategory.DISINFECTION)
                .baseCostPerM3PerDay(new BigDecimal("30.00"))
                .energyKwhPerM3(new BigDecimal("0.01"))
                .chemicalCostPerM3(new BigDecimal("0.02"))
                .laborFactorPercent(new BigDecimal("0.5"))
                .maintenancePercent(new BigDecimal("1.0"))
                .applicableSources(Set.of(WaterSourceType.RIVER))
                .build();
    }

    @Test
    void deve_retornar_lista_tecnologias_200() throws Exception {
        when(technologyService.findAll(any(), any()))
                .thenReturn(List.of(buildSampleTech()));
        when(technologyMapper.toResponseList(any())).thenReturn(List.of());

        mockMvc.perform(get("/api/technologies"))
                .andExpect(status().isOk());
    }

    @Test
    void deve_aceitar_filtro_por_source_type() throws Exception {
        when(technologyService.findAll(any(), any())).thenReturn(List.of());
        when(technologyMapper.toResponseList(any())).thenReturn(List.of());

        mockMvc.perform(get("/api/technologies")
                        .param("sourceType", "RIVER"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray());
    }

    @Test
    void deve_aceitar_filtro_por_category() throws Exception {
        when(technologyService.findAll(any(), any())).thenReturn(List.of());
        when(technologyMapper.toResponseList(any())).thenReturn(List.of());

        mockMvc.perform(get("/api/technologies")
                        .param("category", "DISINFECTION"))
                .andExpect(status().isOk());
    }
}
