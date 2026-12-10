import { useEffect, useRef, useState } from 'react'
import { sendChatMessage } from '../../services/chatbotService'
import { readChatHistory, saveChatHistory } from '../../services/chatbotConversationStorage'
import './ChatbotWidget.css'

function ChatbotWidget() {
  const [savedHistory] = useState(readChatHistory)
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState(savedHistory.messages)
  const [draft, setDraft] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [storageWarning, setStorageWarning] = useState(savedHistory.errorMessage)
  const inputRef = useRef(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: 'end' })
  }, [messages, isSending, isOpen])

  async function handleSubmit(event) {
    event.preventDefault()
    const text = draft.trim()

    if (!text || isSending) {
      return
    }

    const conversation = [...messages, { role: 'user', text }]
    setMessages(conversation)
    setIsSending(true)
    setErrorMessage('')

    try {
      const answer = await sendChatMessage(conversation)
      const completedConversation = [
        ...conversation,
        { role: 'assistant', text: answer },
      ]
      setMessages(completedConversation)
      setStorageWarning(saveChatHistory(completedConversation))
      setDraft('')
    } catch (error) {
      setMessages(messages)
      setErrorMessage(error.message)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="chatbot-widget">
      <button
        className="chatbot-widget__toggle"
        type="button"
        aria-label={isOpen ? 'Fechar conversa com o assistente' : 'Abrir conversa com o assistente'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((currentIsOpen) => !currentIsOpen)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M4 5.75A2.75 2.75 0 0 1 6.75 3h10.5A2.75 2.75 0 0 1 20 5.75v7.5A2.75 2.75 0 0 1 17.25 16H11l-5.5 4v-4.25A2.75 2.75 0 0 1 4 13.25z" />
          <path d="M8 8h8M8 11.5h5" />
        </svg>
      </button>

      {isOpen && (
        <section
          id="chatbot-panel"
          className="chatbot-widget__panel"
          aria-label="Conversa com o assistente virtual"
        >
          <header className="chatbot-widget__header">
            <div>
              <h2>Assistente Afeto em Prática</h2>
            </div>
            <button
              className="chatbot-widget__close"
              type="button"
              aria-label="Fechar conversa"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </header>

          <div
            className="chatbot-widget__messages"
            role="log"
            aria-label="Mensagens da conversa"
            aria-live="polite"
            aria-relevant="additions text"
          >
            {messages.length === 0 && (
              <p className="chatbot-widget__welcome">
                Olá! Se quiser, conte um pouco do que está acontecendo. Vou tentar ajudar com respeito e acolhimento.
              </p>
            )}
            {messages.map((message, index) => (
              <p
                className={`chatbot-widget__message chatbot-widget__message--${message.role}`}
                key={`${message.role}-${index}`}
              >
                {message.text}
              </p>
            ))}
            {isSending && (
              <p className="chatbot-widget__status" role="status">
                Preparando uma resposta...
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          {errorMessage && (
            <p className="chatbot-widget__error" role="alert">
              {errorMessage}
            </p>
          )}
          {storageWarning && (
            <p className="chatbot-widget__error" role="status">
              {storageWarning}
            </p>
          )}

          <form className="chatbot-widget__form" onSubmit={handleSubmit}>
            <label className="chatbot-widget__visually-hidden" htmlFor="chatbot-message">
              Sua mensagem
            </label>
            <input
              ref={inputRef}
              id="chatbot-message"
              type="text"
              autoComplete="off"
              placeholder="Escreva sua mensagem..."
              value={draft}
              disabled={isSending}
              onChange={(event) => {
                setDraft(event.target.value)
                setErrorMessage('')
              }}
            />
            <button type="submit" disabled={isSending || !draft.trim()}>
              Enviar
            </button>
          </form>
          <p className="chatbot-widget__disclaimer">
            Este assistente não substitui apoio profissional.
          </p>
        </section>
      )}
    </div>
  )
}

export default ChatbotWidget
