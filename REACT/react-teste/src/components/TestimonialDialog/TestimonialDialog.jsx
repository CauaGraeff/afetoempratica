import { useEffect, useRef } from 'react'
import TestimonialForm from '../TestimonialForm/TestimonialForm'
import { CLOSE_TESTIMONIAL_DIALOG_LABEL } from '../../data/muralContent'
import './TestimonialDialog.css'

/**
 * Janela com o formulário de depoimento, aberta a partir do mural.
 * Usa o <dialog> nativo, que já cuida do foco, da tecla Esc e do fundo inerte.
 *
 * @param {{
 *   isOpen: boolean,
 *   onClose: () => void,
 *   onSubmit: (draft: { message: string, author: string }) => Promise<unknown>,
 * }} props
 */
function TestimonialDialog({ isOpen, onClose, onSubmit }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (isOpen && !dialog.open) {
      dialog.showModal()
      // Já deixa o cursor no campo do depoimento, em vez de no botão de fechar
      dialog.querySelector('textarea')?.focus()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  // Depois de enviar, a janela fecha e o post-it novo aparece no mural
  async function handleSubmit(draft) {
    await onSubmit(draft)
    onClose()
  }

  // Clicar no fundo escurecido (fora do formulário) também fecha a janela
  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="testimonial-dialog"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {/* O formulário só é montado com a janela aberta, para começar sempre limpo */}
      {isOpen && (
        <div className="testimonial-dialog__content">
          <button
            className="testimonial-dialog__close"
            type="button"
            onClick={onClose}
            aria-label={CLOSE_TESTIMONIAL_DIALOG_LABEL}
          >
            ✕
          </button>
          <TestimonialForm onSubmit={handleSubmit} />
        </div>
      )}
    </dialog>
  )
}

export default TestimonialDialog
