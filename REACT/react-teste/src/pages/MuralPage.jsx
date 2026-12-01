import { useState } from 'react'
import CorkBoard from '../components/CorkBoard/CorkBoard'
import TestimonialDialog from '../components/TestimonialDialog/TestimonialDialog'
import useTestimonials, { TESTIMONIALS_STATUS } from '../hooks/useTestimonials'
import { MURAL_TITLE } from '../data/siteContent'
import {
  ADD_TESTIMONIAL_HINT,
  ADD_TESTIMONIAL_LABEL,
  MURAL_BOARD_LABEL,
  MURAL_EMPTY_MESSAGE,
  MURAL_LOAD_ERROR_MESSAGE,
  MURAL_LOADING_MESSAGE,
} from '../data/muralContent'
import './MuralPage.css'

// Mensagem mostrada no mural enquanto carrega, quando falha ou quando ainda não há depoimentos
function getBoardStatusMessage(status, testimonialCount) {
  if (status === TESTIMONIALS_STATUS.loading) {
    return MURAL_LOADING_MESSAGE
  }
  if (status === TESTIMONIALS_STATUS.error) {
    return MURAL_LOAD_ERROR_MESSAGE
  }
  return testimonialCount === 0 ? MURAL_EMPTY_MESSAGE : null
}

// Página do Mural: só o mural, com os depoimentos como post-its e um post-it em branco para deixar o seu
function MuralPage() {
  const { testimonials, status, latestTestimonialId, addTestimonial } = useTestimonials()
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <main className="mural-page">
      <h1 className="mural-page__title">{MURAL_TITLE}</h1>
      <CorkBoard
        testimonials={testimonials}
        label={MURAL_BOARD_LABEL}
        addNoteLabel={ADD_TESTIMONIAL_LABEL}
        addNoteHint={ADD_TESTIMONIAL_HINT}
        onAddNote={() => setIsDialogOpen(true)}
        statusMessage={getBoardStatusMessage(status, testimonials.length)}
        latestTestimonialId={latestTestimonialId}
      />
      <TestimonialDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={addTestimonial}
      />
    </main>
  )
}

export default MuralPage
