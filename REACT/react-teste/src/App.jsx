import SiteHeader from './components/SiteHeader/SiteHeader'
import HeroSection from './components/HeroSection/HeroSection'
import TopicCardGrid from './components/TopicCardGrid/TopicCardGrid'
import { SITE_NAME, navigationItems, topicCards } from './data/siteContent'

function App() {
  return (
    <>
      <SiteHeader siteName={SITE_NAME} navigationItems={navigationItems} />
      <main>
        <HeroSection
          title={SITE_NAME}
          actionLabel="Saiba mais"
          actionHref="#temas"
        />
        <div id="temas">
          <TopicCardGrid cards={topicCards} />
        </div>
      </main>
    </>
  )
}

export default App
