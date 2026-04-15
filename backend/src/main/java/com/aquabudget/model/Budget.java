package com.aquabudget.model;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "budgets")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Budget {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false, unique = true)
    private Project project;

    @OneToMany(mappedBy = "budget", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("category ASC")
    @Builder.Default
    private List<BudgetLine> lines = new ArrayList<>();

    @Column(name = "total_capex", precision = 15, scale = 2)
    private BigDecimal totalCapex;

    @Column(name = "total_opex", precision = 15, scale = 2)
    private BigDecimal totalOpex;

    @Column(name = "contingency_percent", nullable = false, precision = 5, scale = 2)
    @Builder.Default
    private BigDecimal contingencyPercent = new BigDecimal("15.00");

    @Column(name = "grand_total", precision = 15, scale = 2)
    private BigDecimal grandTotal;

    @Column(name = "calculated_at", nullable = false)
    private LocalDateTime calculatedAt;

    public void addLine(BudgetLine line) {
        lines.add(line);
        line.setBudget(this);
    }

    public void clearLines() {
        lines.clear();
    }
}
