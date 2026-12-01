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
 * @returns {Promise<Array<{ id: string, message: string, author: string | null, createdAt: string }>>}
 */
export async function fetchTestimonials() {
  return sortNewestFirst([...readStoredTestimonials(), ...sampleTestimonials])
}

/**
 * Envia um novo depoimento.
 *
 * @param {{ message: string, author?: string }} draft campos preenchidos no formulário
 * @returns {Promise<{ id: string, message: string, author: string | null, createdAt: string }>} depoimento salvo
 * @throws {Error} quando o depoimento é inválido ou não pode ser salvo
 */
export async function submitTestimonial(draft) {
  const testimonial = normalizeTestimonialDraft(draft)
  const validationError = validateTestimonial(testimonial)

  if (validationError) {
    throw new Error(validationError)
  }

  const savedTestimonial = {
    id: createTestimonialId(),
    ...testimonial,
    createdAt: new Date().toISOString(),
  }

  writeStoredTestimonials([savedTestimonial, ...readStoredTestimonials()])
  return savedTestimonial
}
