// Conteúdo da landing page; os cards ainda são placeholders.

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

const TOPIC_CARD_PLACEHOLDER_COUNT = 6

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
  {
    id: 'nav-item-about-project',
    label: 'Sobre nós',
    href: buildPageHref(ABOUT_PROJECT_PATH),
  },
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
