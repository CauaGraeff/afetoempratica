import { ANONYMOUS_AUTHOR_LABEL } from '../../data/muralContent'
import { getStickyNoteAppearance } from '../../utils/stickyNoteAppearance'
import './StickyNote.css'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' })

/**
 * Post-it preso por uma tachinha, mostrando um depoimento.
 * Depoimentos longos viram um post-it grande, e alguns post-its ficam com a ponta dobrada.
 * Quando isNew é verdadeiro, o post-it entra com uma animação de "pendurar".
 */
function StickyNote({ testimonial, isNew = false }) {
  const { noteColor, pinColor, tilt, offsetX, offsetY, pinShift, isFolded, isLarge } =
    getStickyNoteAppearance(testimonial)
  const className = [
    'sticky-note',
    `sticky-note--${noteColor}`,
    isLarge && 'sticky-note--large',
    isFolded && 'sticky-note--folded',
    isNew && 'sticky-note--new',
  ]
    .filter(Boolean)
    .join(' ')
  const noteStyle = {
    '--note-tilt': `${tilt}deg`,
    '--note-offset-x': `${offsetX}px`,
    '--note-offset-y': `${offsetY}px`,
    '--pin-shift': `${pinShift}%`,
  }

  return (
    <article className={className} style={noteStyle}>
      <span className={`sticky-note__pin sticky-note__pin--${pinColor}`} aria-hidden="true" />
      <blockquote className="sticky-note__message">
        <p>{testimonial.message}</p>
      </blockquote>
      <footer className="sticky-note__footer">
        <span className="sticky-note__author">
          {testimonial.author ?? ANONYMOUS_AUTHOR_LABEL}
        </span>
        <time dateTime={testimonial.createdAt}>
          {dateFormatter.format(new Date(testimonial.createdAt))}
        </time>
      </footer>
    </article>
  )
}

export default StickyNote
