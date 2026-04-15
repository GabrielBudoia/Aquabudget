package com.aquabudget.repository;

import com.aquabudget.model.WaterSource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface WaterSourceRepository extends JpaRepository<WaterSource, UUID> {
}
