// Conteúdo provisório da landing page.
// Os itens do menu e os cards são placeholders e serão preenchidos com o conteúdo definitivo depois.

import { MURAL_PATH, buildPageHref } from './routes'

export const SITE_NAME = 'Afeto em Prática'
export const MURAL_TITLE = 'Mural'

const NAVIGATION_PLACEHOLDER_COUNT = 6
const TOPIC_CARD_PLACEHOLDER_COUNT = 6

// O primeiro item leva ao Mural; os demais seguem como placeholders
export const navigationItems = [
  { id: 'nav-item-mural', label: MURAL_TITLE, href: buildPageHref(MURAL_PATH) },
  ...Array.from({ length: NAVIGATION_PLACEHOLDER_COUNT - 1 }, (_, index) => ({
    id: `nav-item-${index + 2}`,
    label: `Item ${index + 2}`,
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
