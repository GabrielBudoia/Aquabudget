-- V2: Dados de referência — tecnologias de tratamento de água (benchmarks EPA/ASCE)

-- Pré-tratamento
INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000001', 'Aeration', 'PRETREATMENT', 80.00, 0.3000, 0.0000, 0.50, 1.50,
        'Introduces air into water to remove dissolved gases (iron, manganese, H2S) and improve dissolved oxygen levels.');

INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000002', 'Chemical Dosing (pH Correction)', 'PRETREATMENT', 40.00, 0.0100, 0.0500, 0.50, 1.00,
        'Adjusts pH using lime, soda ash, or acid to optimize downstream treatment processes.');

-- Tratamento primário
INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000003', 'Coagulation/Flocculation', 'PRIMARY', 150.00, 0.0500, 0.0300, 1.50, 2.00,
        'Destabilizes and aggregates suspended particles using chemical coagulants (alum, ferric chloride) and gentle mixing.');

INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000004', 'Sedimentation', 'PRIMARY', 100.00, 0.0200, 0.0000, 1.00, 1.50,
        'Gravity-based settling of flocculated particles in clarifiers or sedimentation basins.');

-- Tratamento secundário
INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000005', 'Rapid Sand Filtration', 'SECONDARY', 200.00, 0.1000, 0.0100, 1.00, 2.00,
        'Removes remaining suspended solids through granular media beds with periodic backwashing.');

INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000006', 'Slow Sand Filtration', 'SECONDARY', 120.00, 0.0200, 0.0000, 1.50, 1.00,
        'Biological filtration through fine sand at low rates. Effective for small-to-medium plants with good raw water quality.');

INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000007', 'Membrane Filtration (UF/MF)', 'SECONDARY', 600.00, 0.4000, 0.0200, 1.00, 3.00,
        'Pressure-driven membrane separation (ultrafiltration or microfiltration) for high-quality effluent.');

INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000008', 'Biological Activated Sludge', 'SECONDARY', 500.00, 0.6000, 0.0100, 2.00, 2.50,
        'Aerobic biological treatment using suspended microbial growth for organic matter and nutrient removal.');

INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000009', 'Trickling Filter', 'SECONDARY', 350.00, 0.2000, 0.0000, 1.50, 2.00,
        'Fixed-film biological treatment where wastewater trickles over media colonized by microorganisms.');

-- Tratamento terciário
INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000010', 'Granular Activated Carbon', 'TERTIARY', 250.00, 0.0500, 0.0100, 1.00, 3.00,
        'Adsorption of dissolved organic compounds, taste, odor, and micropollutants onto granular carbon beds.');

INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000011', 'Powdered Activated Carbon', 'TERTIARY', 100.00, 0.0200, 0.0800, 1.00, 1.00,
        'PAC dosed directly into the treatment process for seasonal taste/odor or micropollutant events.');

INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000012', 'Ion Exchange', 'TERTIARY', 300.00, 0.1000, 0.0400, 1.00, 2.50,
        'Selective removal of ions (hardness, nitrate, heavy metals) using synthetic resin beds.');

-- Desinfeção
INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000013', 'Chlorination', 'DISINFECTION', 30.00, 0.0100, 0.0200, 0.50, 1.00,
        'Chemical disinfection using chlorine gas, sodium hypochlorite, or calcium hypochlorite. Most widely used method.');

INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000014', 'UV Disinfection', 'DISINFECTION', 60.00, 0.0400, 0.0000, 0.50, 2.00,
        'Ultraviolet light inactivation of pathogens without chemical addition. No disinfection byproducts.');

INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000015', 'Ozonation', 'DISINFECTION', 150.00, 0.1000, 0.0100, 1.00, 2.50,
        'Strong oxidant for disinfection and micropollutant degradation. Often combined with biological filtration.');

-- Tratamento avançado
INSERT INTO treatment_technologies (id, name, category, base_cost_per_m3_per_day, energy_kwh_per_m3, chemical_cost_per_m3, labor_factor_percent, maintenance_percent, description)
VALUES ('a1000000-0000-0000-0000-000000000016', 'Reverse Osmosis', 'ADVANCED', 1200.00, 3.5000, 0.0500, 1.50, 3.50,
        'High-pressure membrane process for desalination and removal of dissolved solids, producing near-pure water.');


-- Fontes de água aplicáveis por tecnologia

-- Aeration: GROUNDWATER, WASTEWATER
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000001', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000001', 'WASTEWATER');

-- Chemical Dosing: ALL
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000002', 'RIVER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000002', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000002', 'SEAWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000002', 'WASTEWATER');

-- Coagulation/Flocculation: RIVER, GROUNDWATER, WASTEWATER
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000003', 'RIVER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000003', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000003', 'WASTEWATER');

-- Sedimentation: RIVER, GROUNDWATER, WASTEWATER
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000004', 'RIVER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000004', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000004', 'WASTEWATER');

-- Rapid Sand Filtration: ALL
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000005', 'RIVER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000005', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000005', 'SEAWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000005', 'WASTEWATER');

-- Slow Sand Filtration: RIVER, GROUNDWATER
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000006', 'RIVER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000006', 'GROUNDWATER');

-- Membrane Filtration: ALL
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000007', 'RIVER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000007', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000007', 'SEAWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000007', 'WASTEWATER');

-- Biological Activated Sludge: WASTEWATER
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000008', 'WASTEWATER');

-- Trickling Filter: WASTEWATER
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000009', 'WASTEWATER');

-- GAC: ALL
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000010', 'RIVER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000010', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000010', 'SEAWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000010', 'WASTEWATER');

-- PAC: RIVER, GROUNDWATER
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000011', 'RIVER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000011', 'GROUNDWATER');

-- Ion Exchange: GROUNDWATER, SEAWATER
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000012', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000012', 'SEAWATER');

-- Chlorination: ALL
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000013', 'RIVER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000013', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000013', 'SEAWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000013', 'WASTEWATER');

-- UV Disinfection: ALL
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000014', 'RIVER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000014', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000014', 'SEAWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000014', 'WASTEWATER');

-- Ozonation: ALL
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000015', 'RIVER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000015', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000015', 'SEAWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000015', 'WASTEWATER');

-- Reverse Osmosis: SEAWATER, GROUNDWATER, WASTEWATER
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000016', 'SEAWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000016', 'GROUNDWATER');
INSERT INTO technology_applicable_sources VALUES ('a1000000-0000-0000-0000-000000000016', 'WASTEWATER');
