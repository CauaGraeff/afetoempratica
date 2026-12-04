import { useEffect, useRef } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Calcula o progresso da rolagem (de 0 a 1) enquanto o contêiner sai da tela.
 * Se a página rolar menos que a altura do contêiner, o progresso usa a rolagem
 * disponível, para que o efeito sempre chegue ao fim.
 */
function getScrollProgress(container) {
  const maxPageScroll = document.documentElement.scrollHeight - window.innerHeight
  const scrollRange = Math.min(container.offsetHeight, maxPageScroll)

  if (scrollRange <= 0) {
    return 0
  }

  return Math.min(Math.max(window.scrollY / scrollRange, 0), 1)
}

/**
 * Efeito de parallax que revela a imagem aos poucos: no topo da página mostra
 * a parte de cima da imagem e, conforme a pessoa rola, desliza até a parte de baixo.
 * A posição é aplicada direto no estilo para não causar novas renderizações do React.
 *
 * @returns {import('react').RefObject<HTMLImageElement>} ref para a imagem, que deve estar dentro do contêiner do efeito
 */
function useParallaxScroll() {
  const imageRef = useRef(null)

  useEffect(() => {
    const image = imageRef.current
    const container = image.parentElement
    const reducedMotionQuery = window.matchMedia(REDUCED_MOTION_QUERY)
    let animationFrameId = null
    let currentOffset = 0
    let targetOffset = 0

    const applyOffset = () => {
      animationFrameId = null
      const hiddenImageHeight = Math.max(image.offsetHeight - container.offsetHeight, 0)
      const progress = reducedMotionQuery.matches ? 0 : getScrollProgress(container)
      targetOffset = -progress * hiddenImageHeight

      if (reducedMotionQuery.matches) {
        currentOffset = targetOffset
        image.style.transform = `translate3d(0, ${currentOffset}px, 0)`
        return
      }

      const distance = targetOffset - currentOffset
      if (Math.abs(distance) < 0.1) {
        currentOffset = targetOffset
      } else {
        currentOffset += distance * 0.015
        animationFrameId = window.requestAnimationFrame(applyOffset)
      }

      image.style.transform = `translate3d(0, ${currentOffset}px, 0)`
    }

    // Agenda a atualização para o próximo quadro, evitando cálculos repetidos durante a rolagem
    const scheduleOffsetUpdate = () => {
      if (animationFrameId === null) {
        animationFrameId = window.requestAnimationFrame(applyOffset)
      }
    }

    applyOffset()
    image.addEventListener('load', scheduleOffsetUpdate)
    window.addEventListener('scroll', scheduleOffsetUpdate, { passive: true })
    window.addEventListener('resize', scheduleOffsetUpdate)
    reducedMotionQuery.addEventListener('change', scheduleOffsetUpdate)

    return () => {
      image.removeEventListener('load', scheduleOffsetUpdate)
      window.removeEventListener('scroll', scheduleOffsetUpdate)
      window.removeEventListener('resize', scheduleOffsetUpdate)
      reducedMotionQuery.removeEventListener('change', scheduleOffsetUpdate)
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId)
      }
    }
  }, [])

  return imageRef
}

export default useParallaxScroll
