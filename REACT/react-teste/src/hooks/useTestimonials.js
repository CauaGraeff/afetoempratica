import { useCallback, useEffect, useState } from 'react'
import { fetchTestimonials, submitTestimonial } from '../services/testimonialService'

export const TESTIMONIALS_STATUS = {
  loading: 'loading',
  ready: 'ready',
  error: 'error',
}

/**
 * Carrega os depoimentos do mural e permite adicionar novos.
 *
 * @returns {{
 *   testimonials: Array<object>,
 *   status: string,
 *   latestTestimonialId: string | null,
 *   addTestimonial: (draft: { message: string, author?: string }) => Promise<object>,
 * }}
 */
function useTestimonials() {
  const [testimonials, setTestimonials] = useState([])
  const [status, setStatus] = useState(TESTIMONIALS_STATUS.loading)
  const [latestTestimonialId, setLatestTestimonialId] = useState(null)

  useEffect(() => {
    let isActive = true

    fetchTestimonials()
      .then((loadedTestimonials) => {
        if (isActive) {
          setTestimonials(loadedTestimonials)
          setStatus(TESTIMONIALS_STATUS.ready)
        }
      })
      .catch(() => {
        if (isActive) {
          setStatus(TESTIMONIALS_STATUS.error)
        }
      })

    // Evita atualizar o estado se a pessoa sair da página antes de a busca terminar
    return () => {
      isActive = false
    }
  }, [])

  // O novo depoimento entra no começo do mural e é marcado para ganhar a animação de chegada
  const addTestimonial = useCallback(async (draft) => {
    const savedTestimonial = await submitTestimonial(draft)
    setTestimonials((currentTestimonials) => [savedTestimonial, ...currentTestimonials])
    setLatestTestimonialId(savedTestimonial.id)
    return savedTestimonial
  }, [])

  return { testimonials, status, latestTestimonialId, addTestimonial }
}

export default useTestimonials
