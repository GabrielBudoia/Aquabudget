# Configuração GA4 e Search Console — Aquabudget

## 1. Google Analytics 4

### Setup

1. Aceder a https://analytics.google.com
2. Criar propriedade GA4 para `aquabudget.app`
3. Copiar o **Measurement ID** (formato: `G-XXXXXXXXXX`)
4. Adicionar ao ficheiro `.env` de produção:
   ```
   VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```

### Integração no código

O componente `GoogleAnalytics.tsx` injeta o script automaticamente se `VITE_GA_MEASUREMENT_ID` estiver definido.

Incluir no componente de layout raiz (onde o React Router estiver configurado):

```tsx
import { GoogleAnalytics } from '@/components/seo/GoogleAnalytics'

// Dentro do componente com <BrowserRouter>:
function Layout() {
  return (
    <>
      <GoogleAnalytics />   {/* rastreia page_view a cada mudança de rota */}
      <Outlet />
    </>
  )
}
```

### Eventos de Conversão

Usar as funções de `AnalyticsEvents.ts` nos pontos de conversão:

```tsx
import {
  trackExportPDF,
  trackCreateProject,
  trackCalculatorUsed,
  trackExportExcel,
  trackLogin,
} from '@/components/seo/AnalyticsEvents'

// Exportar PDF
<button onClick={() => {
  trackExportPDF(project.id, project.name)
  handleExportPDF()
}}>
  Exportar PDF
</button>

// Criar projeto
trackCreateProject(projectType) // chamar após sucesso na API

// Usar calculadora
trackCalculatorUsed('agua_potavel', 500) // tipo + capacidade m³/dia

// Login bem-sucedido
trackLogin('email_password')
```

### Metas no GA4

Configurar as seguintes metas em **GA4 → Admin → Conversions**:

| Evento | Descrição |
|---|---|
| `export_pdf` | Utilizador exportou orçamento em PDF |
| `create_project` | Utilizador criou um novo projeto |
| `calculator_used` | Utilizador utilizou a calculadora |
| `export_excel` | Utilizador exportou para Excel |

### Verificar Eventos

1. Instalar extensão [Google Analytics Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger)
2. Ou usar: **GA4 → Admin → DebugView**
3. Navegar pela aplicação e confirmar que os eventos aparecem em tempo real

---

## 2. Google Search Console

### Setup

1. Aceder a https://search.google.com/search-console
2. Adicionar propriedade → **URL prefix** → `https://aquabudget.app`
3. Verificar via tag HTML (adicionar ao `index.html`):

```html
<meta name="google-site-verification" content="SEU_TOKEN_AQUI" />
```

Ou adicionar a variável de ambiente:
```
VITE_GOOGLE_VERIFICATION=SEU_TOKEN_AQUI
```

E atualizar `index.html`:
```html
<!-- Substituir o valor hardcoded pela env var via vite-plugin-html se necessário -->
<meta name="google-site-verification" content="SEU_TOKEN_AQUI" />
```

### Após verificação

1. **Sitemaps** → Submeter `https://aquabudget.app/sitemap.xml`
2. Aguardar 24-48h para indexação inicial
3. Monitorar **Cobertura** → confirmar que `/login` não está indexado

### Alertas recomendados

Configurar alertas de email para:
- Quedas de performance (Core Web Vitals)
- Erros de indexação
- Penalizações manuais

---

## 3. Estrutura de Dados (Rich Results)

Após o deploy, validar em https://search.google.com/test/rich-results:

- **URL**: `https://aquabudget.app/`
- Deve detectar: **FAQ** e **WebApplication**

Se houver erros, verificar os componentes:
- [`FAQJsonLd.tsx`](../../frontend/src/components/seo/FAQJsonLd.tsx)
- [`WebAppJsonLd.tsx`](../../frontend/src/components/seo/WebAppJsonLd.tsx)
