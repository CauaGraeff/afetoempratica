import './ConversationCard.css'

/**
 * Renderiza um item da lista de orientações, com suporte a rótulo destacado ou subtópicos opcionais.
 *
 * @param {string|{label?: string, text: string, subItems?: string[]}} item conteúdo do tópico
 * @param {number} index índice do item na lista
 * @returns {JSX.Element} item de lista renderizado
 */
function renderScenarioItem(item, index) {
  if (typeof item === 'string') {
    return (
      <li key={index} className="conversation-card__list-item">
        {item}
      </li>
    )
  }

  return (
    <li key={index} className="conversation-card__list-item">
      {item.label && (
        <strong className="conversation-card__item-label">{item.label}: </strong>
      )}
      <span>{item.text}</span>
      {item.subItems?.length > 0 && (
        <ul className="conversation-card__sublist">
          {item.subItems.map((subItem, subIndex) => (
            <li key={subIndex} className="conversation-card__subitem">
              {subItem}
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

/**
 * Card de orientação exibido nas linhas de relacionamento da página inicial.
 *
 * @param {object} props
 * @param {string} props.title título do card
 * @param {Array<string|{label?: string, text: string, subItems?: string[]}>} [props.items] tópicos do card
 * @returns {JSX.Element} card estruturado
 */
function ConversationCard({ title, items }) {
  const hasItems = Array.isArray(items) && items.length > 0

  return (
    <article className="conversation-card">
      <header className="conversation-card__header">
        <h4 className="conversation-card__title">{title}</h4>
      </header>
      {hasItems ? (
        <ul className="conversation-card__list">
          {items.map((item, index) => renderScenarioItem(item, index))}
        </ul>
      ) : (
        <div className="conversation-card__space" aria-hidden="true" />
      )}
    </article>
  )
}

export default ConversationCard
