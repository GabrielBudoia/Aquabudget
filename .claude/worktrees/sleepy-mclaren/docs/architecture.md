# Arquitetura do Aquabudget

## Visão Geral

```
┌─────────────────────────────────────────────────────────┐
│                       Utilizador                         │
│                    (Browser / Mobile)                    │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTPS
                           ▼
┌──────────────────────────────────────────────────────────┐
│              GitHub Pages (CDN estático)                  │
│         React + Vite — SPA (Single Page App)             │
│                                                          │
│  Páginas:                                                │
│    /login         → Autenticação                         │
│    /orcamentos    → Lista de orçamentos                  │
│    /orcamentos/novo → Criação de orçamento               │
│    /orcamentos/:id  → Detalhe / edição                   │
└──────────────────────────┬───────────────────────────────┘
                           │ REST + JWT (HTTPS)
                           ▼
┌──────────────────────────────────────────────────────────┐
│          Backend — Java 17 + Spring Boot                  │
│                                                          │
│  Endpoints principais:                                   │
│    POST /auth/login                                      │
│    POST /auth/register                                   │
│    GET|POST  /api/orcamentos                             │
│    GET|PUT|DELETE /api/orcamentos/:id                    │
│    GET /api/orcamentos/:id/pdf                           │
│    GET|POST /api/clientes                                │
│                                                          │
│  Segurança: JWT stateless + BCrypt                       │
└──────────────────────────┬───────────────────────────────┘
                           │ JDBC / JPA
                           ▼
┌──────────────────────────────────────────────────────────┐
│                  PostgreSQL 15                            │
│                                                          │
│  Tabelas: users, orcamentos, itens_orcamento, clientes   │
└──────────────────────────────────────────────────────────┘
```

## Pipeline CI/CD

```
Developer
   │
   ├── push feature/* ──────► backend-ci.yml
   │                              │
   │                         mvn package + test
   │                              │
   │                         Upload JAR (artefacto)
   │
   ├── PR → merge main ─────► frontend-deploy.yml
   │   (paths: frontend/**)       │
   │                         npm ci → lint → build
   │                              │
   │                         Deploy → branch gh-pages
   │                              │
   │                         GitHub Pages (URL pública)
   │
   └── git tag v*.*.* ──────► release.yml
                                  │
                             mvn package -DskipTests
                                  │
                             GitHub Release + JAR
```

## Decisões de Arquitetura

| Decisão | Escolha | Motivo |
|---|---|---|
| Hosting frontend | GitHub Pages | Gratuito, CDN global, deploy automático |
| Auth | JWT stateless | Sem sessões no servidor, escala facilmente |
| DB desenvolvimento | H2 in-memory | Zero configuração para onboarding |
| DB produção | PostgreSQL | Robusto, suporta JSON, índices eficientes |
| Build frontend | Vite | Build extremamente rápido vs CRA |
