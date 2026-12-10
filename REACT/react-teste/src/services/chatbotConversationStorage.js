const CHAT_HISTORY_KEY = 'afeto-em-pratica:chatbot-history'

function isChatMessage(message) {
  return (
    message !== null &&
    typeof message === 'object' &&
    (message.role === 'user' || message.role === 'assistant') &&
    typeof message.text === 'string' &&
    message.text.trim().length > 0
  )
}

/**
 * Lê e valida o histórico salvo durante a sessão da aba.
 *
 * @returns {{ messages: Array<{ role: string, text: string }>, errorMessage: string }}
 */
export function readChatHistory() {
  let serializedHistory

  try {
    serializedHistory = window.sessionStorage.getItem(CHAT_HISTORY_KEY)
  } catch {
    return {
      messages: [],
      errorMessage: 'Não foi possível acessar o histórico salvo nesta aba.',
    }
  }

  if (serializedHistory === null) {
    return { messages: [], errorMessage: '' }
  }

  let messages

  try {
    messages = JSON.parse(serializedHistory)
  } catch {
    return {
      messages: [],
      errorMessage: 'O histórico salvo estava inválido e não pôde ser recuperado.',
    }
  }

  if (!Array.isArray(messages) || !messages.every(isChatMessage)) {
    return {
      messages: [],
      errorMessage: 'O histórico salvo estava inválido e não pôde ser recuperado.',
    }
  }

  return { messages, errorMessage: '' }
}

/**
 * Salva o histórico no armazenamento da sessão da aba.
 *
 * @param {Array<{ role: string, text: string }>} messages mensagens validadas da conversa
 * @returns {string} mensagem de erro ou string vazia quando o histórico foi salvo
 */
export function saveChatHistory(messages) {
  try {
    window.sessionStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(messages))
    return ''
  } catch {
    return 'Não foi possível salvar o histórico; ele pode se perder ao recarregar a página.'
  }
}
