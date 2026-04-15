package com.aquabudget.model;

import com.aquabudget.model.enums.WaterSourceType;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Table(name = "water_sources")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WaterSource {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Enumerated(EnumType.STRING)
    @Column(name = "source_type", nullable = false, length = 50)
    private WaterSourceType sourceType;

    @Column(name = "turbidity_ntu", precision = 10, scale = 2)
    private BigDecimal turbidityNtu;

    @Column(name = "tds_mg_l", precision = 10, scale = 2)
    private BigDecimal tdsMgL;

    @Column(name = "ph", precision = 4, scale = 2)
    private BigDecimal ph;

    @Column(name = "hardness_mg_l", precision = 10, scale = 2)
    private BigDecimal hardnessMgL;

    @Column(name = "iron_mg_l", precision = 8, scale = 4)
    private BigDecimal ironMgL;

    @Column(name = "manganese_mg_l", precision = 8, scale = 4)
    private BigDecimal manganeseMgL;

    @Column(name = "bacterial_count", precision = 12, scale = 0)
    private BigDecimal bacterialCount;

    @Column(name = "temperature", precision = 5, scale = 2)
    private BigDecimal temperature;
}
