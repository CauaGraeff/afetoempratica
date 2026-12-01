// Guarda no navegador a resposta à pergunta da primeira visita.

const ALLY_ANSWER_STORAGE_KEY = 'afeto-em-pratica:ally-answer'

// Valor salvo quando a pessoa fecha o aviso (Esc) sem escolher uma resposta
export const DISMISSED_ANSWER = 'dismissed'

/**
 * Lê a resposta salva.
 *
 * @returns {string | null} resposta salva, ou null se a pessoa ainda não respondeu
 *   ou se o armazenamento do navegador não estiver disponível
 */
export function readAllyAnswer() {
  try {
    return window.localStorage.getItem(ALLY_ANSWER_STORAGE_KEY)
  } catch {
    // Navegação privada ou armazenamento bloqueado: tratamos como primeira visita
    return null
  }
}

/**
 * Salva a resposta da pessoa.
 *
 * @param {string} answer valor da opção escolhida ou DISMISSED_ANSWER
 */
export function saveAllyAnswer(answer) {
  try {
    window.localStorage.setItem(ALLY_ANSWER_STORAGE_KEY, answer)
  } catch {
    // Sem armazenamento a resposta não persiste, e o aviso volta na próxima visita
  }
}
