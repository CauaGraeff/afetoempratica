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
    </section>
  )
}

export default HeroSection
