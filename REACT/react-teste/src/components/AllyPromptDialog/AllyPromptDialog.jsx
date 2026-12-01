import { useEffect, useRef } from 'react'
import {
  DISMISSED_ANSWER,
  readAllyAnswer,
  saveAllyAnswer,
} from '../../services/allyAnswerStorage'
import alliesIllustration from '../../assets/allies-with-flags.webp'
import './AllyPromptDialog.css'

/**
 * Aviso exibido só na primeira visita, perguntando se a pessoa é aliada.
 * Usa o <dialog> nativo, que já cuida do foco, da tecla Esc e do fundo inerte.
 *
 * @param {object} props
 * @param {string} props.question pergunta exibida no aviso
 * @param {Array<{value: string, label: string, tone: string, icon: string}>} props.options respostas possíveis
 * @param {(option: object) => void} props.onAnswer chamada com a opção escolhida, após salvar a resposta
 */
function AllyPromptDialog({ question, options, onAnswer }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (readAllyAnswer() === null) {
      dialog.showModal()
      // Foca o próprio aviso para não pré-selecionar nenhuma resposta
      dialog.focus()
    }

    // Fechar com Esc conta como visto, para o aviso não voltar a cada visita
    const handleCancel = () => saveAllyAnswer(DISMISSED_ANSWER)
    dialog.addEventListener('cancel', handleCancel)

    return () => {
      dialog.removeEventListener('cancel', handleCancel)
      if (dialog.open) {
        dialog.close()
      }
    }
  }, [])

  const handleAnswer = (option) => {
    saveAllyAnswer(option.value)
    dialogRef.current.close()
    onAnswer(option)
  }

  return (
    <dialog
      ref={dialogRef}
      className="ally-prompt"
      tabIndex={-1}
      aria-labelledby="ally-prompt-question"
    >
      <div className="ally-prompt__illustration">
        <img src={alliesIllustration} alt="" width="880" height="506" />
      </div>
      <h2 id="ally-prompt-question" className="ally-prompt__question">
        {question}
      </h2>
      <div className="ally-prompt__options">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`ally-prompt__option ally-prompt__option--${option.tone}`}
            onClick={() => handleAnswer(option)}
          >
            <span className="ally-prompt__option-icon" aria-hidden="true">
              {option.icon}
            </span>
            {option.label}
          </button>
        ))}
      </div>
    </dialog>
  )
}

export default AllyPromptDialog
