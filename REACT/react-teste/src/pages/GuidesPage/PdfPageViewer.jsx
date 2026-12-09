import { useEffect, useRef, useState } from 'react'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

GlobalWorkerOptions.workerSrc = pdfWorkerUrl

const PDF_URL = '/guias/manual-comunicacao-LGBTI-completo.pdf'

function PdfDocumentPage({ pdfDocument, pageNumber, availableWidth }) {
  const canvasRef = useRef(null)
  const [renderError, setRenderError] = useState(false)

  useEffect(() => {
    let cancelled = false
    let renderTask

    async function renderPage() {
      if (availableWidth <= 0) {
        return
      }

      const page = await pdfDocument.getPage(pageNumber)
      if (cancelled) {
        return
      }

      const canvas = canvasRef.current
      const canvasContext = canvas.getContext('2d')
      const originalViewport = page.getViewport({ scale: 1 })
      const scale = Math.min(1.25, availableWidth / originalViewport.width)
      const viewport = page.getViewport({ scale })
      const outputScale = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.floor(viewport.width * outputScale)
      canvas.height = Math.floor(viewport.height * outputScale)
      canvas.style.width = `${viewport.width}px`
      canvas.style.height = `${viewport.height}px`

      renderTask = page.render({
        canvasContext,
        viewport,
        transform:
          outputScale === 1
            ? null
            : [outputScale, 0, 0, outputScale, 0, 0],
      })
      await renderTask.promise
    }

    renderPage().catch((error) => {
      if (!cancelled) {
        console.error(`Falha ao renderizar a página ${pageNumber} do guia.`, error)
        setRenderError(true)
      }
    })

    return () => {
      cancelled = true
      renderTask?.cancel()
    }
  }, [availableWidth, pageNumber, pdfDocument])

  return (
    <figure className="guides-pdf-page">
      {renderError ? (
        <p className="guides-pdf-viewer__error" role="alert">
          Não foi possível exibir a página {pageNumber}.
        </p>
      ) : (
        <canvas
          ref={canvasRef}
          className="guides-pdf-page__canvas"
          role="img"
          aria-label={`Página ${pageNumber} do guia`}
        />
      )}
      <figcaption className="guides-pdf-page__caption">
        Página {pageNumber}
      </figcaption>
    </figure>
  )
}

function PdfPageViewer({ pageNumbers }) {
  const viewerRef = useRef(null)
  const [pdfDocument, setPdfDocument] = useState(null)
  const [availableWidth, setAvailableWidth] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer) {
      return undefined
    }

    const updateViewerWidth = () => {
      setAvailableWidth(viewer.clientWidth - 32)
    }

    updateViewerWidth()
    const resizeObserver = new ResizeObserver(updateViewerWidth)
    resizeObserver.observe(viewer)

    return () => resizeObserver.disconnect()
  }, [])

  useEffect(() => {
    let cancelled = false
    const loadingTask = getDocument({ url: PDF_URL })

    loadingTask.promise
      .then((document) => {
        if (!cancelled) {
          setPdfDocument(document)
          setIsLoading(false)
        }
      })
      .catch((error) => {
        if (!cancelled) {
          console.error('Falha ao carregar o PDF do guia.', error)
          setLoadError(true)
          setIsLoading(false)
        }
      })

    return () => {
      cancelled = true
      loadingTask.destroy()
    }
  }, [])

  return (
    <div className="guides-pdf-viewer" ref={viewerRef}>
      {isLoading && (
        <p className="guides-pdf-viewer__status" role="status">
          Carregando páginas do guia...
        </p>
      )}
      {loadError && (
        <p className="guides-pdf-viewer__error" role="alert">
          Não foi possível carregar o guia. Tente novamente.
        </p>
      )}
      <div className="guides-pdf-viewer__pages">
        {pdfDocument &&
          pageNumbers.map((pageNumber) => (
            <PdfDocumentPage
              key={pageNumber}
              pdfDocument={pdfDocument}
              pageNumber={pageNumber}
              availableWidth={availableWidth}
            />
          ))}
      </div>
    </div>
  )
}

export default PdfPageViewer
