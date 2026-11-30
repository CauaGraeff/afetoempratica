import TopicCard from '../TopicCard/TopicCard'
import './TopicCardGrid.css'

function TopicCardGrid({ cards }) {
  return (
    <section className="topic-card-grid" aria-label="Temas">
      {cards.map((card) => (
        <TopicCard
          key={card.id}
          title={card.title}
          description={card.description}
          href={card.href}
        />
      ))}
    </section>
  )
}

export default TopicCardGrid
