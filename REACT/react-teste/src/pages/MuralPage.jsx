import HeroSection from '../components/HeroSection/HeroSection'
import TopicCardGrid from '../components/TopicCardGrid/TopicCardGrid'
import { MURAL_TITLE, topicCards } from '../data/siteContent'

// Página do Mural: reúne os cards que antes ficavam na landing page
function MuralPage() {
  return (
    <main>
      <HeroSection title={MURAL_TITLE} />
      <TopicCardGrid cards={topicCards} />
    </main>
  )
}

export default MuralPage
