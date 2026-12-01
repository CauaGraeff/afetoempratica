import StickyNote from '../StickyNote/StickyNote'
import './CorkBoard.css'

/**
 * Mural de cortiça com moldura de madeira, onde cada depoimento aparece como um post-it.
 *
 * O primeiro espaço do mural é um post-it em branco que convida a pessoa a deixar o seu.
 *
 * @param {{
 *   testimonials: Array<object>,
 *   label: string,
 *   addNoteLabel: string,
 *   addNoteHint: string,
 *   onAddNote: () => void,
 *   statusMessage?: string | null,
 *   latestTestimonialId?: string | null,
 * }} props statusMessage aparece abaixo do post-it em branco (carregando, vazio ou erro)
 */
function CorkBoard({
  testimonials,
  label,
  addNoteLabel,
  addNoteHint,
  onAddNote,
  statusMessage = null,
  latestTestimonialId = null,
}) {
  return (
    <section className="cork-board" aria-label={label}>
      <div className="cork-board__surface">
        <ul className="cork-board__notes">
          <li>
            <button className="cork-board__add-note" type="button" onClick={onAddNote}>
              <span className="cork-board__add-note-icon" aria-hidden="true">
                +
              </span>
              <span className="cork-board__add-note-label">{addNoteLabel}</span>
              <span className="cork-board__add-note-hint">{addNoteHint}</span>
            </button>
          </li>
          {!statusMessage &&
            testimonials.map((testimonial) => (
              <li key={testimonial.id}>
                <StickyNote
                  testimonial={testimonial}
                  isNew={testimonial.id === latestTestimonialId}
                />
              </li>
            ))}
        </ul>
        {statusMessage && (
          <p className="cork-board__status" role="status">
            {statusMessage}
          </p>
        )}
      </div>
    </section>
  )
}

export default CorkBoard
