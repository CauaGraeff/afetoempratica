import heroImage from '../../assets/paper-crowd-hero.jpg'
import useParallaxScroll from '../../hooks/useParallaxScroll'
import './HeroSection.css'

/**
 * Topo da página com imagem em parallax, título e um botão opcional.
 * Quando actionIcon é informado, o ícone aparece ao lado do texto ao destacar o botão.
 */
function HeroSection({
  title,
  description,
  actionLabel,
  actionHref,
  actionIcon,
  onActionClick,
  showScrollIndicator = false,
}) {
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
      {description && (
        <p className="hero-section__description">{description}</p>
      )}
      {actionLabel && (
        <a className="hero-section__action" href={actionHref} onClick={onActionClick}>
          {actionIcon && (
            <img
              className="hero-section__action-icon"
              src={actionIcon}
              alt=""
              aria-hidden="true"
            />
          )}
          {actionLabel}
        </a>
      )}
      {showScrollIndicator && (
        <span className="hero-section__scroll-indicator" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 4v16m0 0 7-7m-7 7-7-7" />
          </svg>
        </span>
      )}
    </section>
  )
}

export default HeroSection
