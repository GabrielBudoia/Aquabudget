package com.aquabudget.service;

import com.aquabudget.dto.request.ProjectCreateRequest;
import com.aquabudget.exception.InvalidProjectConfigException;
import com.aquabudget.exception.ResourceNotFoundException;
import com.aquabudget.mapper.ProjectMapper;
import com.aquabudget.model.Project;
import com.aquabudget.model.TreatmentTechnology;
import com.aquabudget.model.WaterSource;
import com.aquabudget.repository.ProjectRepository;
import com.aquabudget.repository.TreatmentTechnologyRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private static final Logger log = LoggerFactory.getLogger(ProjectService.class);

    private final ProjectRepository projectRepository;
    private final TreatmentTechnologyRepository technologyRepository;
    private final ProjectMapper projectMapper;

    @Transactional
    public Project createProject(ProjectCreateRequest request) {
        log.info("[INFO] A criar projeto: {}", request.name());

        WaterSource waterSource = projectMapper.toWaterSource(request.waterSource());

        Set<TreatmentTechnology> technologies = new HashSet<>();
        for (UUID techId : request.selectedTechnologyIds()) {
            TreatmentTechnology tech = technologyRepository.findById(techId)
                    .orElseThrow(() -> new InvalidProjectConfigException(
                            "Technology not found: " + techId));
            technologies.add(tech);
        }

        Project project = Project.builder()
                .name(request.name())
                .location(request.location())
                .projectType(request.projectType())
                .capacityM3PerDay(request.capacityM3PerDay())
                .waterSource(waterSource)
                .selectedTechnologies(technologies)
                .build();

        Project saved = projectRepository.save(project);
        log.info("[INFO] Projeto criado com ID: {}", saved.getId());

        return saved;
    }

    @Transactional(readOnly = true)
    public Project getProject(UUID id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", id));
    }
}
