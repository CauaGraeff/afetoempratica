import HeroSection from '../../components/HeroSection/HeroSection'
import {
  ALLY_GUIDE_TITLE,
  ALLY_GUIDE_SOURCES_TITLE,
  BACK_TO_HOME_LABEL,
  allyGuideSections,
  allyGuideSources,
} from '../../data/allyGuideContent'
import { HOME_PATH, buildPageHref } from '../../data/routes'
import './AllyGuidePage.css'

function AllyGuidePage() {
  return (
    <main>
      <HeroSection title={ALLY_GUIDE_TITLE} />
      <article className="ally-guide">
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

        <section className="ally-guide__section" aria-labelledby="sources">
          <h2 id="sources" className="ally-guide__heading">
            {ALLY_GUIDE_SOURCES_TITLE}
          </h2>
          <ul className="ally-guide__sources">
            {allyGuideSources.map((source) => (
              <li key={source.id}>
                <a className="ally-guide__source-link" href={source.href}>
                  {source.label}
                </a>
                <span className="ally-guide__source-description">
                  {source.description}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <a className="ally-guide__back-link" href={buildPageHref(HOME_PATH)}>
          {BACK_TO_HOME_LABEL}
        </a>
      </article>
    </main>
  )
}

export default AllyGuidePage
