import HeroSection from '../../components/HeroSection/HeroSection'
import { GUIDES_TITLE } from '../../data/siteContent'
import './GuidesPage.css'

function GuidesPage() {
  return (
    <main>
      <HeroSection title={GUIDES_TITLE} />
      <section className="guides-page" aria-label="Guias">
        <p className="guides-page__message">
          Os guias e materiais de apoio serão adicionados aqui em breve.
        </p>
      </section>
    </main>
  )
}

export default GuidesPage
