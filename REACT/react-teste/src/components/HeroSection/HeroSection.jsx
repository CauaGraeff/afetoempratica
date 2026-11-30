import heroImage from '../../assets/paper-crowd-hero.jpg'
import useParallaxScroll from '../../hooks/useParallaxScroll'
import './HeroSection.css'

function HeroSection({ title, actionLabel, actionHref }) {
  const backgroundRef = useParallaxScroll()

  return (
    <section className="hero-section">
      <img
        ref={backgroundRef}
        className="hero-section__background"
        src={heroImage}
        alt=""
      />
      <h1 className="hero-section__title">{title}</h1>
      {actionLabel && (
        <a className="hero-section__action" href={actionHref}>
          {actionLabel}
        </a>
      )}
    </section>
  )
}

export default HeroSection
