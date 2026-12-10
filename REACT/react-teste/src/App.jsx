import SiteHeader from './components/SiteHeader/SiteHeader'
import LandingPage from './pages/LandingPage'
import AllyGuidePage from './pages/AllyGuidePage/AllyGuidePage'
import AboutProjectPage from './pages/AboutProjectPage/AboutProjectPage'
import EmergencyPage from './pages/EmergencyPage/EmergencyPage'
import GuidesPage from './pages/GuidesPage/GuidesPage'
import MuralPage from './pages/MuralPage'
import ChatbotWidget from './components/ChatbotWidget/ChatbotWidget'
import useHashRoute from './hooks/useHashRoute'
import { SITE_NAME, navigationItems } from './data/siteContent'
import {
  ABOUT_PROJECT_PATH,
  ALLY_GUIDE_PATH,
  EMERGENCY_PATH,
  GUIDES_PATH,
  HOME_PATH,
  MURAL_PATH,
  buildPageHref,
} from './data/routes'

// Escolhe a página pelo caminho do hash; qualquer caminho desconhecido mostra a landing page
function renderPage(path) {
  if (path === ABOUT_PROJECT_PATH) {
    return <AboutProjectPage />
  }
  if (path === ALLY_GUIDE_PATH) {
    return <AllyGuidePage />
  }
  if (path === MURAL_PATH) {
    return <MuralPage />
  }
  if (path === GUIDES_PATH) {
    return <GuidesPage />
  }
  if (path === EMERGENCY_PATH) {
    return <EmergencyPage />
  }
  return <LandingPage />
}

function App() {
  const currentPath = useHashRoute()

  return (
    <>
      <SiteHeader
        siteName={SITE_NAME}
        homeHref={buildPageHref(HOME_PATH)}
        navigationItems={navigationItems}
      />
      {renderPage(currentPath)}
      <ChatbotWidget />
    </>
  )
}

export default App
