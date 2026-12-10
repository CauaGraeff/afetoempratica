// Conteúdo provisório da landing page.
// O menu contém links para Mural, Guia, Emergência e Sobre nós; os demais itens e os cards são placeholders.

import {
  ABOUT_PROJECT_PATH,
  EMERGENCY_PATH,
  GUIDES_PATH,
  MURAL_PATH,
  buildPageHref,
} from './routes'

export const SITE_NAME = 'Afeto em Prática'
export const MURAL_TITLE = 'Mural'
export const GUIDES_TITLE = 'Guia'
export const EMERGENCY_TITLE = 'Emergência'

const NAVIGATION_ITEM_COUNT = 6
const TOPIC_CARD_PLACEHOLDER_COUNT = 6

// Os três primeiros itens e o quinto levam a páginas reais; os demais permanecem placeholders
export const navigationItems = [
  { id: 'nav-item-mural', label: MURAL_TITLE, href: buildPageHref(MURAL_PATH) },
  {
    id: 'nav-item-guides',
    label: GUIDES_TITLE,
    href: buildPageHref(GUIDES_PATH),
  },
  {
    id: 'nav-item-emergency',
    label: EMERGENCY_TITLE,
    href: buildPageHref(EMERGENCY_PATH),
  },
  ...Array.from({ length: NAVIGATION_ITEM_COUNT - 3 }, (_, index) => {
    const itemNumber = index + 4
    if (itemNumber === 5) {
      return {
        id: `nav-item-${itemNumber}`,
        label: 'Sobre nós',
        href: buildPageHref(ABOUT_PROJECT_PATH),
      }
    }

    return {
      id: `nav-item-${itemNumber}`,
      label: `Item ${itemNumber}`,
      href: '#',
    }
  }),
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
