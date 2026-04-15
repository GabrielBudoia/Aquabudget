package com.aquabudget.repository;

import com.aquabudget.model.TreatmentTechnology;
import com.aquabudget.model.enums.TechnologyCategory;
import com.aquabudget.model.enums.WaterSourceType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface TreatmentTechnologyRepository extends JpaRepository<TreatmentTechnology, UUID> {

    List<TreatmentTechnology> findByCategory(TechnologyCategory category);

    @Query("SELECT t FROM TreatmentTechnology t JOIN t.applicableSources s WHERE s = :sourceType")
    List<TreatmentTechnology> findByApplicableSource(@Param("sourceType") WaterSourceType sourceType);

    @Query("SELECT t FROM TreatmentTechnology t JOIN t.applicableSources s WHERE s = :sourceType AND t.category = :category")
    List<TreatmentTechnology> findByApplicableSourceAndCategory(
            @Param("sourceType") WaterSourceType sourceType,
            @Param("category") TechnologyCategory category);
}
