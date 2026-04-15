package com.aquabudget.mapper;

import com.aquabudget.dto.response.TechnologyResponse;
import com.aquabudget.model.TreatmentTechnology;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface TechnologyMapper {

    TechnologyResponse toResponse(TreatmentTechnology entity);

    List<TechnologyResponse> toResponseList(List<TreatmentTechnology> entities);
}
