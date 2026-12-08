import { useId, useState } from 'react'
import {
  TESTIMONIAL_AUTHOR_LABEL,
  TESTIMONIAL_AUTHOR_MAX_LENGTH,
  TESTIMONIAL_AUTHOR_PLACEHOLDER,
  TESTIMONIAL_ERROR_MESSAGE,
  TESTIMONIAL_FORM_TITLE,
  TESTIMONIAL_MESSAGE_LABEL,
  TESTIMONIAL_MESSAGE_MAX_LENGTH,
  TESTIMONIAL_MESSAGE_PLACEHOLDER,
  TESTIMONIAL_SUBMIT_LABEL,
  TESTIMONIAL_SUBMITTING_LABEL,
  TESTIMONIAL_SUCCESS_MESSAGE,
  LARGE_NOTE_HINT,
  LARGE_NOTE_MIN_LENGTH,
} from '../../data/muralContent'
import {
  normalizeTestimonialDraft,
  validateTestimonial,
} from '../../utils/testimonialValidation'
import './TestimonialForm.css'

const FEEDBACK_TYPE = {
  success: 'success',
  error: 'error',
}

/**
 * Formulário para a pessoa deixar um depoimento no mural.
 *
 * @param {{ onSubmit: (draft: { message: string, author: string }) => Promise<unknown> }} props
 */
function TestimonialForm({ onSubmit }) {
  const fieldId = useId()
  const [message, setMessage] = useState('')
  const [author, setAuthor] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const messageId = `${fieldId}-message`
  const authorId = `${fieldId}-author`
  const counterId = `${fieldId}-counter`
  const feedbackId = `${fieldId}-feedback`

  async function handleSubmit(event) {
    event.preventDefault()

    // Valida antes de enviar para dar a resposta na hora; o serviço valida de novo ao salvar
    const validationError = validateTestimonial(normalizeTestimonialDraft({ message, author }))
    if (validationError) {
      setFeedback({ type: FEEDBACK_TYPE.error, text: validationError })
      return
    }

    setIsSubmitting(true)
    setFeedback(null)

    try {
      await onSubmit({ message, author })
      setMessage('')
      setAuthor('')
      setFeedback({ type: FEEDBACK_TYPE.success, text: TESTIMONIAL_SUCCESS_MESSAGE })
    } catch (error) {
      setFeedback({
        type: FEEDBACK_TYPE.error,
        text: error instanceof Error ? error.message : TESTIMONIAL_ERROR_MESSAGE,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="testimonial-form" onSubmit={handleSubmit} noValidate>
      <h2 className="testimonial-form__title">{TESTIMONIAL_FORM_TITLE}</h2>

      <label className="testimonial-form__label" htmlFor={messageId}>
        {TESTIMONIAL_MESSAGE_LABEL}
      </label>
      <textarea
        id={messageId}
        className="testimonial-form__field testimonial-form__field--message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder={TESTIMONIAL_MESSAGE_PLACEHOLDER}
        maxLength={TESTIMONIAL_MESSAGE_MAX_LENGTH}
        rows={5}
        required
        aria-describedby={`${counterId} ${feedbackId}`}
      />
      <p id={counterId} className="testimonial-form__counter">
        {message.length >= LARGE_NOTE_MIN_LENGTH && (
          <span className="testimonial-form__large-hint">{LARGE_NOTE_HINT} · </span>
        )}
        {message.length}/{TESTIMONIAL_MESSAGE_MAX_LENGTH}
      </p>

      <label className="testimonial-form__label" htmlFor={authorId}>
        {TESTIMONIAL_AUTHOR_LABEL}
      </label>
      <input
        id={authorId}
        className="testimonial-form__field"
        type="text"
        value={author}
        onChange={(event) => setAuthor(event.target.value)}
        placeholder={TESTIMONIAL_AUTHOR_PLACEHOLDER}
        maxLength={TESTIMONIAL_AUTHOR_MAX_LENGTH}
        autoComplete="name"
      />

      <div className="testimonial-form__actions">
        <button className="testimonial-form__submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? TESTIMONIAL_SUBMITTING_LABEL : TESTIMONIAL_SUBMIT_LABEL}
        </button>
        <p
          id={feedbackId}
          className={`testimonial-form__feedback${feedback ? ` testimonial-form__feedback--${feedback.type}` : ''}`}
          role="status"
        >
          {feedback?.text}
        </p>
      </div>
    </form>
  )
}

export default TestimonialForm
