import HeroSection from '../components/HeroSection/HeroSection'
import AllyPromptDialog from '../components/AllyPromptDialog/AllyPromptDialog'
import Aurora from '../components/Aurora/Aurora'
import ConversationCard from '../components/ConversationCard/ConversationCard'
import { SITE_NAME } from '../data/siteContent'
import {
  ALLY_PROMPT_QUESTION,
  allyPromptOptions,
} from '../data/allyPromptContent'
import { relationshipLevels } from '../data/relationshipScenarios'
import {
  ABOUT_PROJECT_PATH,
  ALLY_GUIDE_PATH,
  GUIDES_PATH,
  MURAL_PATH,
  buildPageHref,
} from '../data/routes'
import fullstackResidencyLogo from '../assets/fullstack-residency-logo.svg'
import familyTitleGif from '../assets/family-title.gif'
import friendTitleGif from '../assets/friend-title.gif'
import acquaintanceTitleGif from '../assets/acquaintance-title.gif'
import problemSituationsTitleGif from '../assets/2026-12-09-Situacoes-problema-.gif'
import './LandingPage.css'

const auroraPalettes = {
  family: ['#ec77b7', '#8b72e8', '#5bc8d4', '#ec77b7'],
  friend: ['#36c9a5', '#55a9e8', '#a47be5', '#36c9a5'],
  acquaintance: ['#ffc66d', '#fb8464', '#8e80cf', '#ffc66d'],
  problems: ['#ff354d', '#e51d43', '#ff754f', '#ff354d'],
}

// Mapeia a imagem de título de cada categoria
const categoryTitleImages = {
  family: familyTitleGif,
  friend: friendTitleGif,
  acquaintance: acquaintanceTitleGif,
}

const problemSituations = [
  {
    id: 'hurtful-phrases',
    title: 'O que não falar',
    items: [
      '“É só uma fase”, “Você nem parece” ou “tem certeza?”.',
    ],
  },
  {
    id: 'sharing',
    title: 'Posso contar para as outras pessoas?',
    items: [
      'Se seu conhecido/amigo ou familiar permitir, então tudo certo; senão, não fale para ninguém e, se possível, converse com ele(a) primeiro.',
    ],
  },
  {
    id: 'partner',
    title: 'A pessoa quer levar namorada ou namorado, o que eu faço?',
    items: [
      'Receba o casal com respeito e não faça piadas sobre sua orientação sexual.',
    ],
  },
  {
    id: 'religion',
    title: 'Minha religião pensa diferente, e agora?',
    items: [
      'Manter a calma e respirar.',
      'Ouvir o que a pessoa tem a dizer sem transformar em uma discussão religiosa.',
      'Não usar frases como “isso é falta de Deus”, “vou orar para você mudar” ou “é só resistir à tentação”.',
      'Entender que você pode demonstrar carinho e respeito mesmo tendo dúvidas sobre o assunto.',
      'Não contar para ninguém sem a permissão da pessoa.',
      'Não tentar mudar a orientação sexual ou a identidade de gênero da pessoa à força.',
    ],
  },
]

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
          actionHref={buildPageHref(ABOUT_PROJECT_PATH)}
          actionIcon={fullstackResidencyLogo}
          showScrollIndicator
        />
        <section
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
                      categoryTitleImages[level.id] ? 'relationship-line__title--gif' : ''
                    }`}
                  >
                    {categoryTitleImages[level.id] ? (
                      <img src={categoryTitleImages[level.id]} alt={level.label} />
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
                    <ConversationCard
                      key={scenario.id}
                      title={scenario.title}
                      items={scenario.items}
                    />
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
              <h3
                className="problem-situations__title problem-situations__title--gif"
                id="problem-situations-title"
              >
                <img src={problemSituationsTitleGif} alt="Situações problema" />
              </h3>
            </header>
            <div className="problem-situations__grid">
              {problemSituations.map((situation) => (
                <ConversationCard
                  key={situation.id}
                  title={situation.title}
                  items={situation.items}
                />
              ))}
            </div>
          </section>
          <section className="landing-page__closing-ctas" aria-label="Mais recursos">
            <div className="landing-page__cta">
              <p className="landing-page__cta-text">
                Caso ainda tenha alguma dúvida ou deseje aprender mais, confira
                o guia completo.
              </p>
              <a
                className="landing-page__cta-link landing-page__cta-link--guide"
                href={buildPageHref(GUIDES_PATH)}
              >
                Guia
              </a>
            </div>
            <div className="landing-page__cta">
              <p className="landing-page__cta-text">
                Caso deseje compartilhar um pouco da sua experiência ou contar
                como o site te ajudou a entender alguém, não se esqueça de
                publicar um depoimento no mural.
              </p>
              <a
                className="landing-page__cta-link landing-page__cta-link--mural"
                href={buildPageHref(MURAL_PATH)}
              >
                Mural
              </a>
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
