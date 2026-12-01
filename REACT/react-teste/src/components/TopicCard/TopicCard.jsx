import './TopicCard.css'

function TopicCard({ title, description, href }) {
  return (
    <article className="topic-card">
      <h2 className="topic-card__title">
        <a className="topic-card__link" href={href}>
          {title}
        </a>
      </h2>
      <p className="topic-card__description">{description}</p>
    </article>
  )
}

export default TopicCard
