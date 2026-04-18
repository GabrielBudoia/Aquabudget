# Aquabudget — Frontend

Ferramenta de orçamentação para projetos de tratamento de água (ETA, ETAR, Industrial).

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | React 18 + TypeScript + Vite 5 |
| Estilos | Tailwind CSS 3 + shadcn/ui |
| Routing | React Router v6 |
| Estado | Zustand (local) + React Query (servidor) |
| Formulários | react-hook-form + Zod |
| Charts | Recharts |
| Export | jsPDF + html2canvas (PDF) · SheetJS xlsx (Excel) |
| i18n | react-i18next (PT + ES) |

---

## Arrancar em desenvolvimento

```bash
# 1. Instalar dependências
npm install

# 2. Copiar variáveis de ambiente
cp .env.example .env.local

# 3. Arrancar servidor de desenvolvimento
npm run dev
```

Abrir: http://localhost:5173

> O modo mock (`VITE_USE_MOCK=true`) está activado por defeito —
> não é necessário backend para desenvolver.

---

## Variáveis de ambiente

| Variável | Descrição | Exemplo |
|---|---|---|
| `VITE_USE_MOCK` | `true` usa dados mock locais | `true` |
| `VITE_API_BASE_URL` | URL da API backend | `http://localhost:8080/api/v1` |
| `VITE_APP_NAME` | Nome da aplicação | `Aquabudget` |
| `VITE_SITE_URL` | URL pública (SEO) | `https://aquabudget.app` |
| `VITE_GA_MEASUREMENT_ID` | ID Google Analytics 4 | `G-XXXXXXXXXX` |

---

## Build de produção

```bash
npm run build
# Output em ./dist/
```

---

## Estrutura de pastas

```
src/
├── components/
│   ├── ui/              # Componentes shadcn/ui
│   ├── layout/          # AppShell, Sidebar, Topbar, MobileNav
│   ├── common/          # MetricCard, StatusBadge, EmptyState, ...
│   ├── dashboard/       # DashboardMetrics, ProjectTable
│   ├── project-form/    # StepIndicator, Step1–4
│   ├── technology/      # TechnologyCard, CostImpactBar, ContingencySlider
│   ├── budget/          # CapexOpexTable, CostDonutChart, ScenarioComparator
│   └── report/          # ReportPreview, ReportConfigPanel, CompanyLogoUpload
├── pages/               # DashboardPage, NewProjectPage, TechnologyPage, BudgetPage, ReportPage
├── store/               # Zustand: projectStore, budgetStore, uiStore
├── hooks/               # useProjects, useTechnologies, useExport, useLocalDraft, ...
├── services/
│   ├── api/             # Contratos de API (reais)
│   └── mock/            # Implementações mock + adaptador
├── data/                # JSON de seed (projetos, tecnologias, qualidade água)
├── types/               # Tipos TypeScript
├── lib/                 # utils, formatters, calculations, constants
├── i18n/                # react-i18next + locales PT + ES
└── router/              # React Router createBrowserRouter
```

---

## Fluxo principal

```
Dashboard → Novo Projeto (4 passos) → Configurador de Tecnologias
         → Vista de Orçamento (CAPEX/OPEX + gráfico + cenários)
         → Relatório (preview + export PDF/Excel)
```

---

## Mock → API real

Quando o backend estiver disponível, alterar `.env.local`:

```env
VITE_USE_MOCK=false
VITE_API_BASE_URL=https://api.aquabudget.app/v1
```

Zero alterações em código — o padrão adaptador trata do resto.

---

## Fórmulas de cálculo

```
CAPEX por tecnologia = capexBase + (flowRateM3Day × unitCostPerM3Day)
Contingência         = capexSubtotal × (contingencyPct / 100)
CAPEX total          = capexSubtotal + contingencyAmount
OPEX anual           = Σ (capexTech × opexAnnualPct)
```
