import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// PT
import ptCommon from './locales/pt/common.json'
import ptDashboard from './locales/pt/dashboard.json'
import ptProject from './locales/pt/project.json'
import ptTechnology from './locales/pt/technology.json'
import ptBudget from './locales/pt/budget.json'
import ptReport from './locales/pt/report.json'

// ES
import esCommon from './locales/es/common.json'
import esDashboard from './locales/es/dashboard.json'
import esProject from './locales/es/project.json'
import esTechnology from './locales/es/technology.json'
import esBudget from './locales/es/budget.json'
import esReport from './locales/es/report.json'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      pt: {
        common: ptCommon,
        dashboard: ptDashboard,
        project: ptProject,
        technology: ptTechnology,
        budget: ptBudget,
        report: ptReport,
      },
      es: {
        common: esCommon,
        dashboard: esDashboard,
        project: esProject,
        technology: esTechnology,
        budget: esBudget,
        report: esReport,
      },
    },
    lng: 'pt',
    fallbackLng: 'pt',
    defaultNS: 'common',
    interpolation: { escapeValue: false },
  })

export default i18n
