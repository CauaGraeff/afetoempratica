/**
 * Envia o histórico da conversa para o chatbot.
 *
 * @param {Array<{ role: string, text: string }>} messages mensagens da conversa
 * @returns {Promise<string>} resposta do chatbot
 */
export async function sendChatMessage(messages) {
  let response

  try {
    response = await fetch('/api/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contextos: messages.map(({ role, text }) => ({
          user: role,
          texto: text,
        })),
      }),
    })
  } catch {
    throw new Error('Não foi possível conectar ao chatbot. Verifique se o backend está em execução.')
  }

  if (!response.ok) {
    throw new Error(`Não foi possível enviar a mensagem (HTTP ${response.status}).`)
  }

  let payload
  try {
    payload = await response.json()
  } catch {
    throw new Error('O chatbot retornou uma resposta inválida.')
  }

  if (typeof payload?.resposta !== 'string' || !payload.resposta.trim()) {
    throw new Error('O chatbot não retornou uma resposta. Tente novamente.')
  }

  return payload.resposta.trim()
}
