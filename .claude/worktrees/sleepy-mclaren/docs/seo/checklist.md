# Checklist SEO Técnica — Aquabudget

## 1. Metadados por Página

- [x] `index.html` — title, description, OG, Twitter otimizados
- [x] Home (`/`) — `SEOHead` com keyword primária
- [x] Projetos (`/projetos`) — `SEOHead` próprio
- [x] Calculadora (`/calculadora`) — `SEOHead` próprio
- [x] Sobre (`/sobre`) — `SEOHead` próprio
- [x] Login (`/login`) — `noindex: true`
- [ ] Detalhe de projeto (`/projetos/:id`) — `SEOHead` dinâmico (implementar quando Agente 2 criar a rota)

## 2. Structured Data (JSON-LD)

- [x] `WebApplication` schema em `index.html` (estático)
- [x] `WebAppJsonLd.tsx` — para incluir no layout
- [x] `OrganizationJsonLd.tsx` — para Home e Sobre
- [x] `BreadcrumbJsonLd.tsx` — para páginas internas
- [x] `FAQJsonLd.tsx` — para Home (rich snippets)

Validar em: https://search.google.com/test/rich-results

## 3. Ficheiros Técnicos

- [x] `/public/robots.txt` — crawlers permitidos, `/api/` e `/login` bloqueados
- [x] `/public/sitemap.xml` — rotas estáticas incluídas
- [x] `/public/manifest.json` — PWA configurado
- [ ] `/public/og-image.png` — **PENDENTE**: criar imagem 1200×630px com branding
- [ ] `/public/icons/icon-192.png` — **PENDENTE**: criar ícone PWA 192×192px
- [ ] `/public/icons/icon-512.png` — **PENDENTE**: criar ícone PWA 512×512px

## 4. Performance (Core Web Vitals)

- [x] `lang="pt-BR"` definido no `<html>` via `SEOHead`
- [x] `rel="canonical"` em todas as páginas indexadas
- [ ] Imagens com `alt` descritivo — verificar quando Agentes 2/3 adicionarem imagens
- [ ] Hierarquia de headings correta (h1 → h2 → h3) — verificar ao implementar páginas
- [ ] Fontes com `font-display: swap` — verificar no Tailwind/CSS
- [ ] Imagens com `loading="lazy"` onde aplicável

Testar com: `npx lighthouse https://aquabudget.app --view`

## 5. Analytics

- [x] `GoogleAnalytics.tsx` — rastreamento de rotas SPA
- [x] `AnalyticsEvents.ts` — eventos de conversão tipados
- [ ] `VITE_GA_MEASUREMENT_ID` configurado no ambiente de produção
- [ ] Testar eventos no GA4 DebugView após deploy

## 6. Search Console

- [ ] Verificar propriedade em https://search.google.com/search-console
- [ ] Submeter `https://aquabudget.app/sitemap.xml`
- [ ] Confirmar que as páginas estão sendo indexadas após 48h do deploy

## 7. Validações Finais (após deploy)

- [ ] https://search.google.com/test/rich-results — validar FAQ e WebApplication
- [ ] https://developers.facebook.com/tools/debug/ — validar Open Graph
- [ ] https://cards-dev.twitter.com/validator — validar Twitter Card
- [ ] https://pagespeed.web.dev/ — Lighthouse score SEO ≥ 95, Performance ≥ 85
