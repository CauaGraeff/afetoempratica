import heroImage from '../../assets/paper-crowd-hero.jpg'
import useParallaxScroll from '../../hooks/useParallaxScroll'
import './HeroSection.css'

// A imagem se move a 40% da velocidade da rolagem, revelando mais dela ao descer
const HERO_PARALLAX_SPEED = 0.4

function HeroSection({ title, actionLabel, actionHref }) {
  const backgroundRef = useParallaxScroll(HERO_PARALLAX_SPEED)

  return (
    <section className="hero-section">
      <img
        ref={backgroundRef}
        className="hero-section__background"
        src={heroImage}
        alt=""
      />
      <h1 className="hero-section__title">{title}</h1>
      <a className="hero-section__action" href={actionHref}>
        {actionLabel}
      </a>
    </section>
  )
}

export default HeroSection
