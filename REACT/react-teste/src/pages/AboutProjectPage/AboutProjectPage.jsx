import residencyLogo from '../../assets/fullstack-residency-5-logo.png'
import './AboutProjectPage.css'

const leftPhotos = ['Foto 01', 'Foto 02']
const rightPhotos = ['Foto 03', 'Foto 04']

function PhotoGroup({ photos, side }) {
  return (
    <div
      className={`about-project__gallery about-project__gallery--${side}`}
      aria-label={`Espaços reservados para fotos, lado ${side === 'left' ? 'esquerdo' : 'direito'}`}
    >
      {photos.map((photo) => (
        <div className="about-project__photo-placeholder" key={photo}>
          <span>{photo}</span>
        </div>
      ))}
    </div>
  )
}

function AboutProjectPage() {
  return (
    <main className="about-project-page">
      <section className="about-project__intro" aria-labelledby="about-project-title">
        <p className="about-project__eyebrow">// sobre o projeto</p>
        <div className="about-project__story">
          <PhotoGroup photos={leftPhotos} side="left" />
          <div className="about-project__copy">
            <h1 className="about-project__title" id="about-project-title">
              Afeto em <span>prática</span>
            </h1>
            <p>
              O Afeto em Prática é um site criado para guiar e apoiar pessoas
              em situações relacionadas à comunidade LGBTQIA+.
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
          <PhotoGroup photos={rightPhotos} side="right" />
        </div>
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
