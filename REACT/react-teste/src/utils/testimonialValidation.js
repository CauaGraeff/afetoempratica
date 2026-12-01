import {
  TESTIMONIAL_AUTHOR_MAX_LENGTH,
  TESTIMONIAL_MESSAGE_MAX_LENGTH,
  TESTIMONIAL_MESSAGE_MIN_LENGTH,
} from '../data/muralContent'

// Remove espaços nas pontas e junta espaços repetidos, mantendo as quebras de linha do texto
function normalizeText(text) {
  return text
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/**
 * Limpa os campos enviados pela pessoa antes de validar ou salvar.
 *
 * @param {{ message: string, author?: string }} draft campos do formulário
 * @returns {{ message: string, author: string | null }} depoimento normalizado; author é null quando ficou em branco
 */
export function normalizeTestimonialDraft({ message, author = '' }) {
  const normalizedAuthor = author.replace(/\s+/g, ' ').trim()

  return {
    message: normalizeText(message),
    author: normalizedAuthor || null,
  }
}

/**
 * Valida um depoimento já normalizado.
 *
 * @param {{ message: string, author: string | null }} testimonial depoimento normalizado
 * @returns {string | null} mensagem de erro para mostrar à pessoa, ou null se estiver válido
 */
export function validateTestimonial({ message, author }) {
  if (message.length < TESTIMONIAL_MESSAGE_MIN_LENGTH) {
    return `O depoimento precisa ter pelo menos ${TESTIMONIAL_MESSAGE_MIN_LENGTH} caracteres.`
  }

  if (message.length > TESTIMONIAL_MESSAGE_MAX_LENGTH) {
    return `O depoimento pode ter no máximo ${TESTIMONIAL_MESSAGE_MAX_LENGTH} caracteres.`
  }

  if (author && author.length > TESTIMONIAL_AUTHOR_MAX_LENGTH) {
    return `O nome pode ter no máximo ${TESTIMONIAL_AUTHOR_MAX_LENGTH} caracteres.`
  }

  return null
}
