package com.aquabudget.controller;

import com.aquabudget.dto.response.TechnologyResponse;
import com.aquabudget.mapper.TechnologyMapper;
import com.aquabudget.model.enums.TechnologyCategory;
import com.aquabudget.model.enums.WaterSourceType;
import com.aquabudget.service.TechnologyService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/technologies")
@RequiredArgsConstructor
@Tag(name = "Technologies", description = "Available water treatment technologies")
public class TechnologyController {

    private final TechnologyService technologyService;
    private final TechnologyMapper technologyMapper;

    @GetMapping
    @Operation(summary = "List treatment technologies",
               description = "Returns all available technologies, optionally filtered by water source type and/or category")
    public ResponseEntity<List<TechnologyResponse>> listTechnologies(
            @RequestParam(required = false) WaterSourceType sourceType,
            @RequestParam(required = false) TechnologyCategory category) {

        var technologies = technologyService.findAll(sourceType, category);
        return ResponseEntity.ok(technologyMapper.toResponseList(technologies));
    }
}
