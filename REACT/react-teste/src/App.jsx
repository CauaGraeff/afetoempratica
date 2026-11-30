import SiteHeader from './components/SiteHeader/SiteHeader'
import LandingPage from './pages/LandingPage'
import AllyGuidePage from './pages/AllyGuidePage/AllyGuidePage'
import useHashRoute from './hooks/useHashRoute'
import { SITE_NAME, navigationItems } from './data/siteContent'
import { ALLY_GUIDE_PATH, HOME_PATH, buildPageHref } from './data/routes'

function App() {
  const currentPath = useHashRoute()

  return (
    <>
      <SiteHeader
        siteName={SITE_NAME}
        homeHref={buildPageHref(HOME_PATH)}
        navigationItems={navigationItems}
      />
      {currentPath === ALLY_GUIDE_PATH ? <AllyGuidePage /> : <LandingPage />}
    </>
  )
}

export default App
