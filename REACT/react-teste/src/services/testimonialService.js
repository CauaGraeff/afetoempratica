// Integração HTTP com a API de depoimentos do backend.
import {
  normalizeTestimonialDraft,
  validateTestimonial,
} from '../utils/testimonialValidation'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8083/api').replace(/\/$/, '')

async function readResponse(response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

function mapTestimonial(testimonial) {
  return {
    id: String(testimonial.id),
    message: testimonial.message,
    author: testimonial.author,
    // O backend envia uma data sem fuso; meio-dia evita mudança de dia ao formatar no navegador.
    createdAt: `${testimonial.createdAt}T12:00:00`,
  }
}

async function request(path, options) {
  try {
    return await fetch(`${API_BASE_URL}${path}`, options)
  } catch {
    throw new Error('Não foi possível conectar ao servidor. Verifique se o backend está em execução.')
  }
}

/**
 * Busca todos os depoimentos do mural, do mais recente para o mais antigo.
 *
 * @returns {Promise<Array<{ id: string, message: string, author: string | null, createdAt: string, appearance?: object }>>}
 */
export async function fetchTestimonials() {
  const response = await request('/testimonials')
  const payload = await readResponse(response)

  if (!response.ok || !Array.isArray(payload)) {
    throw new Error(payload?.message || 'Não foi possível carregar os depoimentos.')
  }

  return payload.map(mapTestimonial)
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

  const response = await request('/testimonials', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: testimonial.message, author: testimonial.author }),
  })
  const payload = await readResponse(response)

  if (!response.ok || !payload?.approved || !payload.testimonial) {
    throw new Error(payload?.message || 'Não foi possível enviar o depoimento.')
  }

  return mapTestimonial(payload.testimonial)
}
