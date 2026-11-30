import HeroSection from '../components/HeroSection/HeroSection'
import TopicCardGrid from '../components/TopicCardGrid/TopicCardGrid'
import AllyPromptDialog from '../components/AllyPromptDialog/AllyPromptDialog'
import { SITE_NAME, topicCards } from '../data/siteContent'
import {
  ALLY_PROMPT_QUESTION,
  allyPromptOptions,
} from '../data/allyPromptContent'
import { ALLY_GUIDE_PATH, buildPageHref } from '../data/routes'
import fullstackResidencyLogo from '../assets/fullstack-residency-logo.png'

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
          actionHref="#temas"
          actionIcon={fullstackResidencyLogo}
        />
        <div id="temas">
          <TopicCardGrid cards={topicCards} />
        </div>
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
