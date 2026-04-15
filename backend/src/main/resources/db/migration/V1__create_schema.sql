-- V1: Esquema base do AquaBudget

CREATE TABLE treatment_technologies (
    id                          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name                        VARCHAR(200) NOT NULL UNIQUE,
    category                    VARCHAR(50) NOT NULL,
    base_cost_per_m3_per_day    NUMERIC(12,2) NOT NULL,
    energy_kwh_per_m3           NUMERIC(8,4) NOT NULL,
    chemical_cost_per_m3        NUMERIC(8,4) NOT NULL DEFAULT 0,
    labor_factor_percent        NUMERIC(5,2) NOT NULL DEFAULT 1.0,
    maintenance_percent         NUMERIC(5,2) NOT NULL DEFAULT 2.0,
    description                 TEXT,
    min_capacity_m3_per_day     NUMERIC(12,2),
    max_capacity_m3_per_day     NUMERIC(12,2)
);

CREATE TABLE technology_applicable_sources (
    technology_id   UUID NOT NULL REFERENCES treatment_technologies(id) ON DELETE CASCADE,
    source_type     VARCHAR(50) NOT NULL,
    PRIMARY KEY (technology_id, source_type)
);

CREATE TABLE water_sources (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_type     VARCHAR(50) NOT NULL,
    turbidity_ntu   NUMERIC(10,2),
    tds_mg_l        NUMERIC(10,2),
    ph              NUMERIC(4,2),
    hardness_mg_l   NUMERIC(10,2),
    iron_mg_l       NUMERIC(8,4),
    manganese_mg_l  NUMERIC(8,4),
    bacterial_count NUMERIC(12,0),
    temperature     NUMERIC(5,2)
);

CREATE TABLE projects (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name                VARCHAR(200) NOT NULL,
    location            VARCHAR(500),
    project_type        VARCHAR(50) NOT NULL,
    capacity_m3_per_day NUMERIC(12,2) NOT NULL,
    water_source_id     UUID REFERENCES water_sources(id),
    created_at          TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE project_technologies (
    project_id      UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    technology_id   UUID NOT NULL REFERENCES treatment_technologies(id),
    PRIMARY KEY (project_id, technology_id)
);

CREATE TABLE budgets (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id          UUID NOT NULL UNIQUE REFERENCES projects(id) ON DELETE CASCADE,
    total_capex         NUMERIC(15,2),
    total_opex          NUMERIC(15,2),
    contingency_percent NUMERIC(5,2) NOT NULL DEFAULT 15.0,
    grand_total         NUMERIC(15,2),
    calculated_at       TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE budget_lines (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    budget_id       UUID NOT NULL REFERENCES budgets(id) ON DELETE CASCADE,
    technology_id   UUID NOT NULL REFERENCES treatment_technologies(id),
    quantity        NUMERIC(12,2) NOT NULL,
    unit_cost       NUMERIC(12,2) NOT NULL,
    subtotal        NUMERIC(15,2) NOT NULL,
    annual_opex     NUMERIC(15,2) NOT NULL DEFAULT 0,
    category        VARCHAR(10) NOT NULL DEFAULT 'CAPEX'
);

-- Índices para consultas frequentes
CREATE INDEX idx_projects_type ON projects(project_type);
CREATE INDEX idx_budget_lines_budget ON budget_lines(budget_id);
CREATE INDEX idx_budgets_project ON budgets(project_id);
