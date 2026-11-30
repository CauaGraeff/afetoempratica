import HeroSection from '../components/HeroSection/HeroSection'
import AllyPromptDialog from '../components/AllyPromptDialog/AllyPromptDialog'
import { SITE_NAME } from '../data/siteContent'
import {
  ALLY_PROMPT_QUESTION,
  allyPromptOptions,
} from '../data/allyPromptContent'
import { ALLY_GUIDE_PATH, buildPageHref } from '../data/routes'
import fullstackResidencyLogo from '../assets/fullstack-residency-logo.svg'
import './LandingPage.css'

// Quem responde "Não" ou "Não sei" é levade para a página explicativa
function handleAllyAnswer(option) {
  if (option.leadsToGuide) {
    window.location.hash = buildPageHref(ALLY_GUIDE_PATH)
  }
}

function LandingPage() {
  return (
    <>
      <main>
        <HeroSection
          title={SITE_NAME}
          actionLabel="Saiba mais sobre o projeto"
          actionHref="#"
          actionIcon={fullstackResidencyLogo}
        />
        {/* Espaço reservado: o conteúdo desta área ainda será definido */}
        <section className="landing-page__reserved" aria-hidden="true" />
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
