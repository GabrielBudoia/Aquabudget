package com.aquabudget.service;

import com.aquabudget.model.TreatmentTechnology;
import com.aquabudget.model.enums.TechnologyCategory;
import com.aquabudget.model.enums.WaterSourceType;
import com.aquabudget.repository.TreatmentTechnologyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TechnologyService {

    private final TreatmentTechnologyRepository technologyRepository;

    public List<TreatmentTechnology> findAll(WaterSourceType sourceType, TechnologyCategory category) {
        if (sourceType != null && category != null) {
            return technologyRepository.findByApplicableSourceAndCategory(sourceType, category);
        }
        if (sourceType != null) {
            return technologyRepository.findByApplicableSource(sourceType);
        }
        if (category != null) {
            return technologyRepository.findByCategory(category);
        }
        return technologyRepository.findAll();
    }
}
