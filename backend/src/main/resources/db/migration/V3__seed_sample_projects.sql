-- V3: Projetos de exemplo para desenvolvimento do frontend

-- 1. ETA Cidade Verde — Municipal, 20.000 m³/dia, rio, tratamento convencional
INSERT INTO water_sources (id, source_type, turbidity_ntu, tds_mg_l, ph, hardness_mg_l, iron_mg_l, manganese_mg_l, bacterial_count, temperature)
VALUES ('b1000000-0000-0000-0000-000000000001', 'RIVER', 120.00, 350.00, 7.20, 150.00, 0.50, 0.10, 2000, 22.00);

INSERT INTO projects (id, name, location, project_type, capacity_m3_per_day, water_source_id)
VALUES ('c1000000-0000-0000-0000-000000000001', 'ETA Cidade Verde', 'Sao Paulo, Brazil', 'MUNICIPAL', 20000.00, 'b1000000-0000-0000-0000-000000000001');

INSERT INTO project_technologies (project_id, technology_id) VALUES
    ('c1000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000003'),  -- Coagulation
    ('c1000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000004'),  -- Sedimentation
    ('c1000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000005'),  -- Rapid Sand Filtration
    ('c1000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000013'); -- Chlorination


-- 2. Dessalinizacao Praia Norte — Municipal, 5.000 m³/dia, água do mar, RO
INSERT INTO water_sources (id, source_type, turbidity_ntu, tds_mg_l, ph, hardness_mg_l, iron_mg_l, manganese_mg_l, bacterial_count, temperature)
VALUES ('b1000000-0000-0000-0000-000000000002', 'SEAWATER', 5.00, 35000.00, 8.10, 6500.00, 0.02, 0.01, 100, 20.00);

INSERT INTO projects (id, name, location, project_type, capacity_m3_per_day, water_source_id)
VALUES ('c1000000-0000-0000-0000-000000000002', 'Dessalinizacao Praia Norte', 'Fortaleza, Brazil', 'MUNICIPAL', 5000.00, 'b1000000-0000-0000-0000-000000000002');

INSERT INTO project_technologies (project_id, technology_id) VALUES
    ('c1000000-0000-0000-0000-000000000002', 'a1000000-0000-0000-0000-000000000002'),  -- Chemical Dosing
    ('c1000000-0000-0000-0000-000000000002', 'a1000000-0000-0000-0000-000000000007'),  -- Membrane Filtration
    ('c1000000-0000-0000-0000-000000000002', 'a1000000-0000-0000-0000-000000000016'), -- Reverse Osmosis
    ('c1000000-0000-0000-0000-000000000002', 'a1000000-0000-0000-0000-000000000014'); -- UV Disinfection


-- 3. Efluente Industrial Metalmax — Industrial, 2.000 m³/dia, água residual, biológico + terciário
INSERT INTO water_sources (id, source_type, turbidity_ntu, tds_mg_l, ph, hardness_mg_l, iron_mg_l, manganese_mg_l, bacterial_count, temperature)
VALUES ('b1000000-0000-0000-0000-000000000003', 'WASTEWATER', 300.00, 2500.00, 6.80, 400.00, 2.50, 0.80, 50000, 28.00);

INSERT INTO projects (id, name, location, project_type, capacity_m3_per_day, water_source_id)
VALUES ('c1000000-0000-0000-0000-000000000003', 'Efluente Industrial Metalmax', 'Manaus, Brazil', 'INDUSTRIAL', 2000.00, 'b1000000-0000-0000-0000-000000000003');

INSERT INTO project_technologies (project_id, technology_id) VALUES
    ('c1000000-0000-0000-0000-000000000003', 'a1000000-0000-0000-0000-000000000001'),  -- Aeration
    ('c1000000-0000-0000-0000-000000000003', 'a1000000-0000-0000-0000-000000000008'),  -- Biological Activated Sludge
    ('c1000000-0000-0000-0000-000000000003', 'a1000000-0000-0000-0000-000000000010'), -- Granular Activated Carbon
    ('c1000000-0000-0000-0000-000000000003', 'a1000000-0000-0000-0000-000000000014'); -- UV Disinfection
