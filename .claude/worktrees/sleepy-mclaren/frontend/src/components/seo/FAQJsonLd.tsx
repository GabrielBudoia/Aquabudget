import { Helmet } from 'react-helmet-async'

const FAQ_ITEMS = [
  {
    question: 'O que é o Aquabudget?',
    answer:
      'O Aquabudget é uma plataforma web profissional para orçamentação de Estações de Tratamento de Água (ETA) industriais. Permite calcular custos, gerir projetos e exportar orçamentos detalhados em PDF.',
  },
  {
    question: 'Que tipos de plantas de tratamento de água o Aquabudget suporta?',
    answer:
      'O Aquabudget suporta orçamentação para ETAs de água potável, estações de tratamento de efluentes industriais e plantas de dessalinização.',
  },
  {
    question: 'Como é calculado o orçamento de uma ETA industrial?',
    answer:
      'O orçamento é calculado com base nos componentes necessários: equipamentos de filtragem, sistemas de dosagem química, estruturas civis, instalações elétricas e automação. Insira a capacidade de tratamento e o tipo de processo para obter uma estimativa detalhada.',
  },
  {
    question: 'Posso exportar o orçamento em PDF?',
    answer:
      'Sim. O Aquabudget gera relatórios profissionais em PDF com todos os detalhes do orçamento, incluindo lista de materiais, custos por categoria e resumo executivo.',
  },
  {
    question: 'O Aquabudget está disponível em português?',
    answer:
      'Sim, o Aquabudget tem suporte completo para português do Brasil (PT-BR) e português de Portugal (PT-PT).',
  },
]

/**
 * Schema.org FAQPage.
 * Incluir na home page para ativar rich snippets no Google.
 */
export function FAQJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  )
}
