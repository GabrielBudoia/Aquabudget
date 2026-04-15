package com.aquabudget.controller;

import com.aquabudget.dto.request.ProjectCreateRequest;
import com.aquabudget.dto.response.ProjectResponse;
import com.aquabudget.mapper.ProjectMapper;
import com.aquabudget.model.Project;
import com.aquabudget.service.ProjectService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
@Tag(name = "Projects", description = "Water treatment plant project management")
public class ProjectController {

    private final ProjectService projectService;
    private final ProjectMapper projectMapper;

    @PostMapping
    @Operation(summary = "Create a new WTP project",
               description = "Creates a project with water source parameters and selected treatment technologies")
    public ResponseEntity<ProjectResponse> createProject(
            @Valid @RequestBody ProjectCreateRequest request) {

        Project project = projectService.createProject(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(projectMapper.toResponse(project));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get project details",
               description = "Returns a project with its water source, technologies, and budget reference")
    public ResponseEntity<ProjectResponse> getProject(@PathVariable UUID id) {
        Project project = projectService.getProject(id);
        return ResponseEntity.ok(projectMapper.toResponse(project));
    }
}
