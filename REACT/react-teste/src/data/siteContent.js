// Conteúdo provisório da landing page.
// Os itens do menu e os cards são placeholders e serão preenchidos com o conteúdo definitivo depois.

export const SITE_NAME = 'Afeto em Prática'

const NAVIGATION_PLACEHOLDER_COUNT = 6
const TOPIC_CARD_PLACEHOLDER_COUNT = 6

export const navigationItems = Array.from(
  { length: NAVIGATION_PLACEHOLDER_COUNT },
  (_, index) => ({
    id: `nav-item-${index + 1}`,
    label: `Item ${index + 1}`,
    href: '#',
  }),
)

export const topicCards = Array.from(
  { length: TOPIC_CARD_PLACEHOLDER_COUNT },
  (_, index) => ({
    id: `topic-card-${index + 1}`,
    title: `Card ${index + 1}`,
    description: 'Conteúdo em breve.',
    href: '#',
  }),
)
