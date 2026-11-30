// Pergunta exibida na primeira visita ao site e suas opções de resposta.
// leadsToGuide indica as respostas que levam à página explicativa sobre ser aliade.
// tone define a cor e icon o símbolo que aparecem ao passar o mouse ou focar o botão.

export const ALLY_PROMPT_QUESTION = 'Você é uma pessoa aliada LGBTQIA+?'

export const allyPromptOptions = [
  { value: 'yes', label: 'Sim', leadsToGuide: false, tone: 'positive', icon: '✓' },
  { value: 'no', label: 'Não', leadsToGuide: true, tone: 'negative', icon: '✕' },
  { value: 'unsure', label: 'Não sei', leadsToGuide: true, tone: 'neutral', icon: '?' },
]
