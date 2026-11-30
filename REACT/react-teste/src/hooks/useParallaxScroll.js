import { useEffect, useRef } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Desloca verticalmente o elemento referenciado conforme a rolagem da página,
 * criando um efeito de parallax. A posição é aplicada direto no estilo do
 * elemento para não causar novas renderizações do React a cada rolagem.
 *
 * @param {number} speedFactor fração da rolagem aplicada ao elemento (0 = parado, 1 = acompanha a página)
 * @returns {import('react').RefObject<HTMLElement>} ref para o elemento animado
 */
function useParallaxScroll(speedFactor) {
  const elementRef = useRef(null)

  useEffect(() => {
    const element = elementRef.current
    const reducedMotionQuery = window.matchMedia(REDUCED_MOTION_QUERY)
    let animationFrameId = null

    const applyOffset = () => {
      animationFrameId = null
      const scrollOffset = reducedMotionQuery.matches ? 0 : window.scrollY
      element.style.transform = `translate3d(0, ${scrollOffset * speedFactor}px, 0)`
    }

    // Agenda a atualização para o próximo quadro, evitando cálculos repetidos durante a rolagem
    const scheduleOffsetUpdate = () => {
      if (animationFrameId === null) {
        animationFrameId = window.requestAnimationFrame(applyOffset)
      }
    }

    applyOffset()
    window.addEventListener('scroll', scheduleOffsetUpdate, { passive: true })
    reducedMotionQuery.addEventListener('change', scheduleOffsetUpdate)

    return () => {
      window.removeEventListener('scroll', scheduleOffsetUpdate)
      reducedMotionQuery.removeEventListener('change', scheduleOffsetUpdate)
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId)
      }
    }
  }, [speedFactor])

  return elementRef
}

export default useParallaxScroll
