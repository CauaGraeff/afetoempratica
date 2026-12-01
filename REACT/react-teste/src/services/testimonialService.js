// Acesso aos depoimentos do Mural.
// Por enquanto os depoimentos ficam salvos no próprio navegador (localStorage), junto com os
// exemplos fixos. Quando o backend existir, basta trocar o corpo destas funções por chamadas
// à API (por exemplo GET e POST em /api/testimonials), mantendo as mesmas assinaturas assíncronas:
// os componentes e o hook useTestimonials não precisam mudar.

import { sampleTestimonials } from '../data/muralContent'
import {
  normalizeTestimonialDraft,
  validateTestimonial,
} from '../utils/testimonialValidation'
import { createRandomAppearance, isValidAppearance } from '../utils/stickyNoteAppearance'

const TESTIMONIALS_STORAGE_KEY = 'afeto-em-pratica:testimonials'

function readStoredTestimonials() {
  try {
    const storedValue = window.localStorage.getItem(TESTIMONIALS_STORAGE_KEY)
    const parsedValue = storedValue ? JSON.parse(storedValue) : []
    return Array.isArray(parsedValue) ? parsedValue : []
  } catch {
    // Armazenamento bloqueado ou conteúdo corrompido: o mural mostra só os exemplos
    return []
  }
}

/**
 * Sorteia e salva uma aparência para depoimentos guardados antes de a aparência ser salva junto.
 * Vai do mais antigo para o mais novo, para cada um inclinar para o lado oposto ao anterior.
 */
function addMissingAppearances(testimonials) {
  if (testimonials.every((testimonial) => isValidAppearance(testimonial.appearance))) {
    return testimonials
  }

  const oldestFirst = [...testimonials].reverse()
  let previousAppearance = null
  const updatedOldestFirst = oldestFirst.map((testimonial) => {
    const appearance = isValidAppearance(testimonial.appearance)
      ? testimonial.appearance
      : createRandomAppearance(previousAppearance)
    previousAppearance = appearance
    return { ...testimonial, appearance }
  })

  const updatedTestimonials = updatedOldestFirst.reverse()
  try {
    writeStoredTestimonials(updatedTestimonials)
  } catch {
    // Sem armazenamento a aparência só vale até recarregar a página
  }
  return updatedTestimonials
}

function writeStoredTestimonials(testimonials) {
  window.localStorage.setItem(TESTIMONIALS_STORAGE_KEY, JSON.stringify(testimonials))
}

function createTestimonialId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function sortNewestFirst(testimonials) {
  return [...testimonials].sort((first, second) => second.createdAt.localeCompare(first.createdAt))
}

/**
 * Busca todos os depoimentos do mural, do mais recente para o mais antigo.
 *
 * @returns {Promise<Array<{ id: string, message: string, author: string | null, createdAt: string, appearance?: object }>>}
 */
export async function fetchTestimonials() {
  const storedTestimonials = addMissingAppearances(readStoredTestimonials())
  return sortNewestFirst([...storedTestimonials, ...sampleTestimonials])
}

/**
 * Envia um novo depoimento.
 *
 * @param {{ message: string, author?: string }} draft campos preenchidos no formulário
 * @returns {Promise<{ id: string, message: string, author: string | null, createdAt: string, appearance: object }>} depoimento salvo
 * @throws {Error} quando o depoimento é inválido ou não pode ser salvo
 */
export async function submitTestimonial(draft) {
  const testimonial = normalizeTestimonialDraft(draft)
  const validationError = validateTestimonial(testimonial)

  if (validationError) {
    throw new Error(validationError)
  }

  const storedTestimonials = readStoredTestimonials()
  const savedTestimonial = {
    id: createTestimonialId(),
    ...testimonial,
    createdAt: new Date().toISOString(),
    // Aparência sorteada agora e salva junto, para o post-it manter sempre o mesmo jeito
    appearance: createRandomAppearance(storedTestimonials[0]?.appearance),
  }

  writeStoredTestimonials([savedTestimonial, ...storedTestimonials])
  return savedTestimonial
}
