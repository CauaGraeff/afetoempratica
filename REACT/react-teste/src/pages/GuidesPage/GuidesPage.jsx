import { lazy, Suspense, useRef, useState } from 'react'
import HeroSection from '../../components/HeroSection/HeroSection'
import { GUIDES_TITLE } from '../../data/siteContent'
import './GuidesPage.css'

const PdfPageViewer = lazy(() => import('./PdfPageViewer'))

const PDF_URL = '/guias/manual-comunicacao-LGBTI-completo.pdf'
const GUIDES_DESCRIPTION =
  'O manual de comunicação LGBT é um guia gratuito voltado para jornalistas, comunicadores, estudantes e o público em geral com o objetivo de promover uma cobertura mais inclusiva, precisa e livre de preconceitos.'

const GUIDE_FOLDERS = [
  {
    title: 'Bandeiras e símbolos',
    pages: [90, 91, 92, 93],
  },
  {
    title: 'Sexualidade, gênero e sexo biológico',
    pages: [19, 20, 21],
  },
  {
    title: 'Orientação sexual',
    pages: [23, 24, 25],
  },
  {
    title: 'Identidade e expressão de gênero',
    pages: [27, 28, 29, 30, 31, 32, 33, 34, 35],
  },
  {
    title: 'Substituindo preconceito',
    pages: [65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75],
  },
  {
    title: 'Guia completo',
    pages: null,
  },
]

function GuidesPage() {
  const pdfDialogRef = useRef(null)
  const [selectedGuide, setSelectedGuide] = useState(null)

  function openPdfDialog(guide) {
    setSelectedGuide(guide)
    pdfDialogRef.current.showModal()
  }

  function closePdfDialog() {
    pdfDialogRef.current.close()
    setSelectedGuide(null)
  }

  return (
    <>
      <main>
        <HeroSection title={GUIDES_TITLE} description={GUIDES_DESCRIPTION} />
        <section className="guides-page" aria-label="Pastas do guia">
          <div className="guides-page__grid">
            {GUIDE_FOLDERS.map((guide) => (
              <button
                key={guide.title}
                className="guides-folder"
                type="button"
                aria-haspopup="dialog"
                aria-controls="guide-pdf-dialog"
                onClick={() => openPdfDialog(guide)}
              >
                <span className="guides-folder__title">{guide.title}</span>
                <span className="guides-folder__action">Abrir pasta</span>
              </button>
            ))}
          </div>
        </section>
      </main>
      <dialog
        ref={pdfDialogRef}
        className="guides-pdf-dialog"
        id="guide-pdf-dialog"
        aria-labelledby="guide-pdf-title"
      >
        <header className="guides-pdf-dialog__header">
          <h2 className="guides-pdf-dialog__title" id="guide-pdf-title">
            {selectedGuide?.title}
          </h2>
          <div className="guides-pdf-dialog__actions">
            {selectedGuide?.pages === null && (
              <a
                className="guides-pdf-dialog__link"
                href={PDF_URL}
                target="_blank"
                rel="noreferrer"
              >
                Abrir em outra aba
              </a>
            )}
            <button
              className="guides-pdf-dialog__close"
              type="button"
              onClick={closePdfDialog}
            >
              Fechar
            </button>
          </div>
        </header>
        {selectedGuide &&
          (selectedGuide.pages === null ? (
            <iframe
              className="guides-pdf-dialog__viewer"
              src={PDF_URL}
              title={`Leitor do PDF: ${selectedGuide.title}`}
            />
          ) : (
            <Suspense
              fallback={
                <p className="guides-pdf-viewer__status" role="status">
                  Carregando leitor de páginas...
                </p>
              }
            >
              <PdfPageViewer pageNumbers={selectedGuide.pages} />
            </Suspense>
          ))}
      </dialog>
    </>
  )
}

export default GuidesPage
