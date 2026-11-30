// Conteúdo provisório da página "O que é ser aliade".
// Todos os textos são placeholders e serão substituídos pelo conteúdo definitivo.

export const ALLY_GUIDE_TITLE = 'O que é ser uma pessoa aliada?'

const PLACEHOLDER_PARAGRAPH = 'Texto em breve.'

export const allyGuideSections = [
  {
    id: 'what-is-an-ally',
    title: 'O que é ser aliade',
    paragraphs: [PLACEHOLDER_PARAGRAPH],
  },
  {
    id: 'basic-information',
    title: 'Informações básicas',
    paragraphs: [PLACEHOLDER_PARAGRAPH],
  },
]

export const ALLY_GUIDE_SOURCES_TITLE = 'Onde pesquisar mais'

const SOURCE_PLACEHOLDER_COUNT = 3

export const allyGuideSources = Array.from(
  { length: SOURCE_PLACEHOLDER_COUNT },
  (_, index) => ({
    id: `source-${index + 1}`,
    label: `Fonte ${index + 1}`,
    description: 'Descrição em breve.',
    href: '#',
  }),
)

export const BACK_TO_HOME_LABEL = 'Ir para a página inicial'
