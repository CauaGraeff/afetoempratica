// Textos e limites da página do Mural.
// O depoimento de teste em sampleTestimonials é um placeholder: a equipe pode trocá-lo pelos
// próprios exemplos (mesmo formato) ou deixar a lista vazia quando os depoimentos reais estiverem disponíveis.

export const ADD_TESTIMONIAL_LABEL = 'Deixe seu depoimento'
export const ADD_TESTIMONIAL_HINT = 'Clique para escrever o seu post-it'
export const CLOSE_TESTIMONIAL_DIALOG_LABEL = 'Fechar'

export const TESTIMONIAL_FORM_TITLE = 'Deixe seu depoimento'
export const TESTIMONIAL_MESSAGE_LABEL = 'Seu depoimento'
export const TESTIMONIAL_MESSAGE_PLACEHOLDER = 'Escreva aqui o que você quer compartilhar...'
export const TESTIMONIAL_AUTHOR_LABEL = 'Seu nome (opcional)'
export const TESTIMONIAL_AUTHOR_PLACEHOLDER = 'Deixe em branco para aparecer como anônimo'
export const TESTIMONIAL_SUBMIT_LABEL = 'Pendurar no mural'
export const TESTIMONIAL_SUBMITTING_LABEL = 'Enviando...'
export const TESTIMONIAL_SUCCESS_MESSAGE = 'Seu depoimento foi pendurado no mural!'
export const TESTIMONIAL_ERROR_MESSAGE = 'Não foi possível enviar agora. Tente de novo em instantes.'

export const MURAL_BOARD_LABEL = 'Depoimentos do mural'
export const MURAL_EMPTY_MESSAGE = 'Ainda não há depoimentos. Que tal deixar o primeiro?'
export const MURAL_LOADING_MESSAGE = 'Carregando depoimentos...'
export const MURAL_LOAD_ERROR_MESSAGE = 'Não foi possível carregar os depoimentos.'

export const ANONYMOUS_AUTHOR_LABEL = 'Anônimo'

// Limites de tamanho: o post-it precisa caber no mural sem cortar o texto.
// Depoimentos acima de LARGE_NOTE_MIN_LENGTH viram um post-it grande, com o dobro do espaço.
export const TESTIMONIAL_MESSAGE_MIN_LENGTH = 10
const REGULAR_NOTE_MAX_LENGTH = 280
export const LARGE_NOTE_MIN_LENGTH = REGULAR_NOTE_MAX_LENGTH + 1
export const TESTIMONIAL_MESSAGE_MAX_LENGTH = REGULAR_NOTE_MAX_LENGTH * 2
export const LARGE_NOTE_HINT = 'Seu depoimento vai virar um post-it grande'
export const TESTIMONIAL_AUTHOR_MAX_LENGTH = 40

export const sampleTestimonials = [
  {
    id: 'sample-test',
    message: 'Depoimento de teste: para mudar ou excluir, basta editar o arquivo muralContent.js e editar a lista sampleTestimonials.',
    author: 'Gabe',
    createdAt: '2026-12-01T12:00:00.000Z',
  },
]
