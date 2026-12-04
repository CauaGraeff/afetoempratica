import { useRef } from 'react'
import HeroSection from '../components/HeroSection/HeroSection'
import AllyPromptDialog from '../components/AllyPromptDialog/AllyPromptDialog'
import Aurora from '../components/Aurora/Aurora'
import { SITE_NAME } from '../data/siteContent'
import {
  ALLY_PROMPT_QUESTION,
  allyPromptOptions,
} from '../data/allyPromptContent'
import { ALLY_GUIDE_PATH, HOME_PATH, buildPageHref } from '../data/routes'
import fullstackResidencyLogo from '../assets/fullstack-residency-logo.svg'
import familyTitleGif from '../assets/family-title.gif'
import './LandingPage.css'

const auroraPalettes = {
  family: ['#ec77b7', '#8b72e8', '#5bc8d4', '#ec77b7'],
  friend: ['#36c9a5', '#55a9e8', '#a47be5', '#36c9a5'],
  acquaintance: ['#ffc66d', '#fb8464', '#8e80cf', '#ffc66d'],
  problems: ['#ff354d', '#e51d43', '#ff754f', '#ff354d'],
}

const relationshipLevels = [
  {
    id: 'family',
    label: 'Familiares',
    scenarios: [
      { id: 'family-first-step', title: 'O que fazer primeiro?' },
      { id: 'family-pronouns', title: 'Errei o pronome' },
      { id: 'family-mistake', title: 'Falei besteira' },
      { id: 'family-support', title: 'Como apoiar' },
    ],
  },
  {
    id: 'friend',
    label: 'Amigo',
    introduction: 'Um amigo se assumiu.',
    scenarios: [
      { id: 'friend-first-step', title: 'O que fazer primeiro?' },
      { id: 'friend-pronouns', title: 'Errei o pronome' },
      { id: 'friend-mistake', title: 'Falei besteira' },
      { id: 'friend-support', title: 'Como apoiar' },
    ],
  },
  {
    id: 'acquaintance',
    label: 'Conhecido',
    introduction: 'Um conhecido se assumiu.',
    scenarios: [
      { id: 'acquaintance-first-step', title: 'O que fazer primeiro?' },
      { id: 'acquaintance-pronouns', title: 'Errei o pronome' },
      { id: 'acquaintance-mistake', title: 'Falei besteira' },
      { id: 'acquaintance-support', title: 'Como apoiar' },
    ],
  },
]

const problemSituations = [
  {
    id: 'hurtful-phrases',
    title: 'O que não falar',
  },
  {
    id: 'sharing',
    title: 'Posso contar para outras pessoas?',
  },
  {
    id: 'prejudice',
    title: 'Alguém fez uma piada preconceituosa',
  },
  {
    id: 'learning',
    title: 'Não entendo muito sobre isso',
  },
  {
    id: 'partner',
    title: 'A pessoa levou o namorado ou a namorada',
  },
  {
    id: 'religion',
    title: 'Minha religião pensa diferente',
  },
]

// Quem responde "Não" ou "Não sei" é levade para a página explicativa
function handleAllyAnswer(option) {
  if (option.leadsToGuide) {
    window.location.hash = buildPageHref(ALLY_GUIDE_PATH)
  }
}

function LandingPage() {
  const landingContentRef = useRef(null)

  function handleHeroAction(event) {
    const landingContent = landingContentRef.current
    if (!landingContent) return

    event.preventDefault()
    landingContent.scrollIntoView({ behavior: 'auto', block: 'start' })
  }

  return (
    <>
      <main>
        <HeroSection
          title={SITE_NAME}
          actionLabel="Saiba mais sobre o projeto"
          actionHref={buildPageHref(HOME_PATH)}
          actionIcon={fullstackResidencyLogo}
          onActionClick={handleHeroAction}
        />
        <section
          ref={landingContentRef}
          id="landing-content"
          className="landing-page__reserved"
        >
          <h2 className="landing-page__subtitle">Situações e como agir</h2>
          <div className="relationship-lines">
            {relationshipLevels.map((level) => (
              <section className={`relationship-line relationship-line--${level.id}`} key={level.id}>
                <Aurora
                  className="relationship-line__aurora"
                  colors={auroraPalettes[level.id]}
                  edgeColor={level.id === 'family' ? 'var(--bg)' : undefined}
                />
                <header className="relationship-line__header relationship-line__header--category">
                  <h3
                    className={`relationship-line__title ${
                      level.id === 'family' ? 'relationship-line__title--gif' : ''
                    }`}
                  >
                    {level.id === 'family' ? (
                      <img src={familyTitleGif} alt="Familiares" />
                    ) : (
                      level.label
                    )}
                  </h3>
                  {level.introduction && (
                    <p className="relationship-line__introduction">{level.introduction}</p>
                  )}
                </header>
                <div className="conversation-grid">
                  {level.scenarios.map((scenario) => (
                    <article className="conversation-card" key={scenario.id}>
                      <h4 className="conversation-card__title">{scenario.title}</h4>
                      <div className="conversation-card__space" aria-hidden="true" />
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <section className="problem-situations" aria-labelledby="problem-situations-title">
            <Aurora
              className="problem-situations__aurora"
              colors={auroraPalettes.problems}
            />
            <header className="problem-situations__header">
              <h3 className="problem-situations__title" id="problem-situations-title">
                Situações problema
              </h3>
            </header>
            <div className="problem-situations__grid">
              {problemSituations.map((situation) => (
                <article className="problem-situation-card" key={situation.id}>
                  <h4 className="problem-situation-card__title">{situation.title}</h4>
                  <div className="conversation-card__space" aria-hidden="true" />
                </article>
              ))}
            </div>
          </section>
        </section>
      </main>
      <AllyPromptDialog
        question={ALLY_PROMPT_QUESTION}
        options={allyPromptOptions}
        onAnswer={handleAllyAnswer}
      />
    </>
  )
}

export default LandingPage
