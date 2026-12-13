import participantsPhoto from '../../assets/participantes.jpeg'
import residencyLogo from '../../assets/fullstack-residency-5-logo.png'
import './AboutProjectPage.css'

const participants = [
  { name: 'Cauã Graeff', role: 'back-end' },
  { name: 'Gabriel Dahlem', role: 'front-end' },
  { name: 'Luiza Scotti Kramer', role: 'back-end' },
  { name: 'Alexandre Eduardo Oliveira', role: 'banco de dados' },
]

function AboutProjectPage() {
  return (
    <main className="about-project-page">
      <section className="about-project__intro" aria-labelledby="about-project-title">
        <p className="about-project__eyebrow">// sobre o projeto</p>
        <div className="about-project__copy">
          <h1 className="about-project__title" id="about-project-title">
            Afeto em <span>prática</span>
          </h1>
          <p>
            O Afeto em Prática é um site criado para guiar e apoiar pessoas
            em como lidar ou entender situações relacionadas à comunidade LGBTQIA+.
          </p>
          <p>
            Este site foi desenvolvido como projeto integrador final da
            Residência Full Stack 5.0.
          </p>
          <a
            className="about-project__residency-link"
            href="https://residenciafullstack.com.br"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={residencyLogo} alt="Residência Full Stack 5.0" />
          </a>
        </div>

        <section className="about-project__team" aria-labelledby="about-project-team">
          <h2 className="about-project__team-title" id="about-project-team">
            Quem faz o Afeto em Prática
          </h2>
          <figure className="about-project__team-figure">
            <div className="about-project__team-visual">
              <img
                className="about-project__team-photo"
                src={participantsPhoto}
                alt="A equipe reunida: Cauã Graeff e Gabriel Dahlem à esquerda, Luiza ao centro e Alexandre Eduardo Oliveira à direita."
              />
              <svg
                className="about-project__connectors"
                viewBox="0 0 1000 677"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id="about-project-arrow"
                    markerWidth="8"
                    markerHeight="8"
                    refX="6"
                    refY="4"
                    orient="auto"
                    markerUnits="strokeWidth"
                  >
                    <path d="M0,0 L8,4 L0,8 Z" />
                  </marker>
                </defs>
                <path d="M300 130 C245 175 170 280 125 665" />
                <path d="M371 380 C343 425 330 560 375 665" />
                <path d="M573 267 C610 340 635 520 625 665" />
                <path d="M839 210 C875 260 930 430 875 665" />
              </svg>
            </div>
            <ol className="about-project__participants">
              {participants.map(({ name, role }) => (
                <li className="about-project__participant" key={name}>
                  {name}
                  <small className="about-project__participant-role">
                    ({role})
                  </small>
                </li>
              ))}
            </ol>
            <figcaption className="about-project__team-caption">
              Nossa equipe reunida na Residência Full Stack 5.0.
            </figcaption>
          </figure>
        </section>
      </section>

      <footer className="about-project__footer" aria-labelledby="about-project-partners">
        <div className="about-project__footer-content">
          <p className="about-project__eyebrow about-project__eyebrow--footer">
            // instituições
          </p>
          <h2 className="about-project__footer-title" id="about-project-partners">
            Quem está por trás da Residência
          </h2>
          <div className="about-project__institutions">
            <article className="about-project__institution">
              <h3>Instituto de Pesquisas ELDORADO</h3>
              <p>
                Com 27 anos de história, o ELDORADO é um dos maiores centros de
                P&amp;D do Brasil. Referência em inovação e capacitação, o
                Instituto utiliza sua infraestrutura de classe mundial para
                transformar conhecimento em impacto social e tecnológico.
              </p>
            </article>
            <article className="about-project__institution">
              <h3>Programa Petrobras Socioambiental</h3>
              <p>
                Por meio do Programa Petrobras Socioambiental, a Petrobras
                promove a implementação de projetos sociais e ambientais
                voluntários em todas as regiões e biomas do Brasil, com o
                objetivo de contribuir para a melhoria da qualidade de vida das
                comunidades e para a conservação do meio ambiente, com foco em
                temas estratégicos tanto para a Petrobras quanto para a
                sociedade brasileira: Educação, Desenvolvimento Econômico
                Sustentável, Oceano e Florestas.
              </p>
            </article>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default AboutProjectPage
