package com.aquabudget.model;

import com.aquabudget.model.enums.TechnologyCategory;
import com.aquabudget.model.enums.WaterSourceType;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.util.Set;
import java.util.UUID;

@Entity
@Table(name = "treatment_technologies")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TreatmentTechnology {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true, length = 200)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private TechnologyCategory category;

    @Column(name = "base_cost_per_m3_per_day", nullable = false, precision = 12, scale = 2)
    private BigDecimal baseCostPerM3PerDay;

    @Column(name = "energy_kwh_per_m3", nullable = false, precision = 8, scale = 4)
    private BigDecimal energyKwhPerM3;

    @Column(name = "chemical_cost_per_m3", nullable = false, precision = 8, scale = 4)
    private BigDecimal chemicalCostPerM3;

    @Column(name = "labor_factor_percent", nullable = false, precision = 5, scale = 2)
    private BigDecimal laborFactorPercent;

    @Column(name = "maintenance_percent", nullable = false, precision = 5, scale = 2)
    private BigDecimal maintenancePercent;

    @Column(columnDefinition = "TEXT")
    private String description;

    @ElementCollection(targetClass = WaterSourceType.class, fetch = FetchType.EAGER)
    @CollectionTable(name = "technology_applicable_sources",
            joinColumns = @JoinColumn(name = "technology_id"))
    @Enumerated(EnumType.STRING)
    @Column(name = "source_type", length = 50)
    private Set<WaterSourceType> applicableSources;

    @Column(name = "min_capacity_m3_per_day", precision = 12, scale = 2)
    private BigDecimal minCapacityM3PerDay;

    @Column(name = "max_capacity_m3_per_day", precision = 12, scale = 2)
    private BigDecimal maxCapacityM3PerDay;
}
