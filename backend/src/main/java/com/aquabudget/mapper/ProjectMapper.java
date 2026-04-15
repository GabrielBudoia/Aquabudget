package com.aquabudget.mapper;

import com.aquabudget.dto.request.ProjectCreateRequest;
import com.aquabudget.dto.request.WaterSourceRequest;
import com.aquabudget.dto.response.ProjectResponse;
import com.aquabudget.dto.response.TechnologyResponse;
import com.aquabudget.dto.response.WaterSourceResponse;
import com.aquabudget.model.Project;
import com.aquabudget.model.TreatmentTechnology;
import com.aquabudget.model.WaterSource;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;
import java.util.Set;

@Mapper(componentModel = "spring", uses = {TechnologyMapper.class})
public interface ProjectMapper {

    WaterSource toWaterSource(WaterSourceRequest request);

    WaterSourceResponse toWaterSourceResponse(WaterSource entity);

    @Mapping(target = "budgetId", expression = "java(project.getBudget() != null ? project.getBudget().getId() : null)")
    @Mapping(target = "selectedTechnologies", source = "selectedTechnologies")
    ProjectResponse toResponse(Project project);

    default List<TechnologyResponse> mapTechnologies(Set<TreatmentTechnology> technologies) {
        if (technologies == null) return List.of();
        return technologies.stream()
                .map(this::technologyToResponse)
                .toList();
    }

    TechnologyResponse technologyToResponse(TreatmentTechnology technology);
}
