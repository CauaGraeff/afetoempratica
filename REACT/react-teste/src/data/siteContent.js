// Conteúdo provisório da landing page.
// O menu contém links para Mural e Guias; os itens restantes e os cards são placeholders.

import { GUIDES_PATH, MURAL_PATH, buildPageHref } from './routes'

export const SITE_NAME = 'Afeto em Prática'
export const MURAL_TITLE = 'Mural'
export const GUIDES_TITLE = 'Guias'

const NAVIGATION_ITEM_COUNT = 6
const TOPIC_CARD_PLACEHOLDER_COUNT = 6

// Os dois primeiros itens levam a páginas reais; os demais permanecem placeholders
export const navigationItems = [
  { id: 'nav-item-mural', label: MURAL_TITLE, href: buildPageHref(MURAL_PATH) },
  {
    id: 'nav-item-guides',
    label: GUIDES_TITLE,
    href: buildPageHref(GUIDES_PATH),
  },
  ...Array.from({ length: NAVIGATION_ITEM_COUNT - 2 }, (_, index) => ({
    id: `nav-item-${index + 3}`,
    label: `Item ${index + 3}`,
    href: '#',
  })),
]

export const topicCards = Array.from(
  { length: TOPIC_CARD_PLACEHOLDER_COUNT },
  (_, index) => ({
    id: `topic-card-${index + 1}`,
    title: `Card ${index + 1}`,
    description: 'Conteúdo em breve.',
    href: '#',
  }),
)
