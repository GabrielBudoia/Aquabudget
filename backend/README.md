# AquaBudget Backend

Water Treatment Plant (WTP) project cost estimation API built with Spring Boot.

## Stack

- Java 21+ / Spring Boot 3.4
- PostgreSQL 16 + Flyway migrations
- SpringDoc OpenAPI (Swagger UI)
- Apache POI (Excel) + OpenHTMLToPDF (PDF)
- JUnit 5 + Mockito + Testcontainers

## Prerequisites

- Java 21+ (JDK)
- Docker (for PostgreSQL)

## Quick Start

```bash
# Start PostgreSQL
docker compose up -d

# Build and run
./mvnw spring-boot:run

# Or on Windows
mvnw.cmd spring-boot:run
```

The API will be available at `http://localhost:8080`.

Swagger UI: `http://localhost:8080/swagger-ui.html`

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | /api/projects | Create a new WTP project |
| GET | /api/projects/{id} | Get project details |
| POST | /api/projects/{id}/budget/calculate | Calculate CAPEX/OPEX budget |
| GET | /api/projects/{id}/budget | Get calculated budget |
| GET | /api/technologies | List treatment technologies |
| POST | /api/budget/export/pdf | Export budget as PDF |
| POST | /api/budget/export/excel | Export budget as Excel |

## Cost Engine

The parametric cost engine uses EPA/ASCE benchmarks with multipliers for:

- **Water source** — river (1.0x), groundwater (0.85x), seawater (1.8x), wastewater (1.5x)
- **Capacity scale** — economies of scale using 0.65 exponent (EPA cost curves)
- **Water quality** — adjustments for turbidity, TDS, pH, iron, bacteria
- **Project type** — industrial (1.15x) vs municipal (1.0x)

Target accuracy: within +/-20% of real project benchmarks.

## Seed Data

The database is seeded with:
- 16 treatment technologies (coagulation, filtration, RO, UV, etc.)
- 3 sample projects for frontend development

## Running Tests

```bash
# Unit tests
./mvnw test

# All tests including integration
./mvnw verify
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| DATABASE_URL | jdbc:postgresql://localhost:5432/aquabudget | JDBC connection URL |
| DATABASE_USERNAME | aquabudget | Database username |
| DATABASE_PASSWORD | aquabudget | Database password |
| SERVER_PORT | 8080 | Server port |
