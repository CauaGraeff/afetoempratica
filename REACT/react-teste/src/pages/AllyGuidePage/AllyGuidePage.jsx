import { useEffect, useRef } from 'react'
import HeroSection from '../../components/HeroSection/HeroSection'
import {
  ALLY_GUIDE_TITLE,
  BACK_TO_HOME_LABEL,
  allyGuideSections,
} from '../../data/allyGuideContent'
import { HOME_PATH, buildPageHref } from '../../data/routes'
import prideFistsArmsImage from '../../assets/pride-fists-arms.png'
import prideFistsUpperImage from '../../assets/pride-fists-upper.png'
import './AllyGuidePage.css'

function AllyGuidePage() {
  const guideRef = useRef(null)

  useEffect(() => {
    const guide = guideRef.current
    if (!guide) return undefined

    let animationFrameId = null

    function updateFists() {
      const guideRect = guide.getBoundingClientRect()
      const guideBottom = guideRect.bottom + window.scrollY
      const paddingTop = Number.parseFloat(window.getComputedStyle(guide).paddingTop) || 0
      const contentStart = guideRect.top + window.scrollY + paddingTop
      const scrollPaddingTop =
        Number.parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const animationStart = contentStart - scrollPaddingTop
      const scrollRange = Math.max(
        0,
        guideBottom - window.innerHeight - animationStart,
      )
      const progress =
        scrollRange > 0
          ? Math.min(Math.max((window.scrollY - animationStart) / scrollRange, 0), 1)
          : 1

      guide.querySelectorAll('.ally-guide__fists').forEach((fists) => {
        const upperImage = fists.querySelector('.ally-guide__fists-upper')
        const armsImage = fists.querySelector('.ally-guide__fists-arms')
        const width = fists.getBoundingClientRect().width

        if (!upperImage?.naturalWidth || !armsImage?.naturalHeight || width === 0) return

        const normalHeight =
          (width * (upperImage.naturalHeight + armsImage.naturalHeight)) /
          upperImage.naturalWidth
        const maximumHeight = Math.max(normalHeight, guideBottom - contentStart)
        const stretchedHeight =
          normalHeight + (maximumHeight - normalHeight) * (1 - progress)

        fists.style.height = `${stretchedHeight}px`
      })
    }

    function scheduleUpdate() {
      if (animationFrameId !== null) return
      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = null
        updateFists()
      })
    }

    const images = Array.from(guide.querySelectorAll('.ally-guide__fists img'))
    images.forEach((image) => image.addEventListener('load', scheduleUpdate))
    updateFists()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)

    return () => {
      images.forEach((image) => image.removeEventListener('load', scheduleUpdate))
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId)
      }
    }
  }, [])

  return (
    <main>
      <HeroSection title={ALLY_GUIDE_TITLE} />
      <article ref={guideRef} className="ally-guide">
        <div
          className="ally-guide__fists ally-guide__fists--left"
          aria-hidden="true"
        >
          <img
            className="ally-guide__fists-upper"
            src={prideFistsUpperImage}
            alt=""
          />
          <img
            className="ally-guide__fists-arms"
            src={prideFistsArmsImage}
            alt=""
          />
        </div>
        <div
          className="ally-guide__fists ally-guide__fists--right"
          aria-hidden="true"
        >
          <img
            className="ally-guide__fists-upper"
            src={prideFistsUpperImage}
            alt=""
          />
          <img
            className="ally-guide__fists-arms"
            src={prideFistsArmsImage}
            alt=""
          />
        </div>
        {allyGuideSections.map((section) => (
          <section
            key={section.id}
            className="ally-guide__section"
            aria-labelledby={section.id}
          >
            <h2 id={section.id} className="ally-guide__heading">
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph, index) => (
              <p key={index} className="ally-guide__paragraph">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <a className="ally-guide__back-link" href={buildPageHref(HOME_PATH)}>
          <span className="ally-guide__back-icon" aria-hidden="true">
            ✓
          </span>
          {BACK_TO_HOME_LABEL}
        </a>
      </article>
    </main>
  )
}

export default AllyGuidePage
