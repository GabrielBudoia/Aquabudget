package com.aquabudget.repository;

import com.aquabudget.model.Project;
import com.aquabudget.model.enums.ProjectType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ProjectRepository extends JpaRepository<Project, UUID> {

    List<Project> findByProjectType(ProjectType projectType);
}
