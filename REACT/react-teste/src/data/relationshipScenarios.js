// Conteúdo das seções de situações e como agir na página inicial.
//
// Como editar depois:
// - Cada categoria possui `label`, `introduction` (subtítulo opcional) e `scenarios`.
// - Cada item em `scenarios` pode ter uma lista `items` com textos simples (strings)
//   ou objetos `{ label, text }` / `{ text, subItems }` quando houver rótulo ou subtópicos.

export const relationshipLevels = [
  {
    id: 'family',
    label: 'Familiares',
    introduction: 'Algum familiar se assumiu, e agora?',
    scenarios: [
      {
        id: 'family-first-step',
        title: 'O que fazer primeiro?',
        items: [
          'Manter a calma e respirar.',
          'Perguntar como a pessoa se sente sobre isso.',
          'Acolha sem julgar: a segurança emocional vem antes de qualquer dúvida.',
        ],
      },
      {
        id: 'family-pronouns',
        title: 'Errei o pronome',
        items: [
          'Pedir desculpas e explicar que não fez por maldade.',
          'Evite dramas ou explicações longas ("Nossa, me perdoa, é que ainda estou me acostumando..."), pois isso desloca o foco para o seu desconforto e constrange a outra pessoa.',
        ],
      },
      {
        id: 'family-mistake',
        title: 'Falei besteira',
        items: [
          'Peça desculpas e mostre que realmente se arrepende do que fez.',
          'Mostre que aprendeu ou está aprendendo e que não repetirá o erro.',
        ],
      },
      {
        id: 'family-support',
        title: 'Como apoiar',
        items: [
          'Perguntar para o familiar se tem algo que você possa fazer.',
          {
            text: 'Se acontecer alguma situação, você deve ajudar seu familiar. Como:',
            subItems: [
              'Oferecer refúgio/abrigo caso ele(a) tenha sido expulso de casa (se puder, é claro);',
              'Acolher em momentos difíceis;',
              'Ser um ombro pra chorar.',
            ],
          },
        ],
      },
      {
        id: 'family-prejudice',
        title: 'Lidar com comentários preconceituosos de outros parentes',
        items: [
          {
            label: 'Situação',
            text: 'Em um almoço de família, um parente faz comentários homofóbicos ou transfóbicos sobre alguém presente ou ausente.',
          },
          {
            label: 'Como agir',
            text: 'Posicione-se de forma firme para não deixar a pessoa LGBTQIAPN+ carregar o peso de se defender sozinha. Um simples "Aqui não falamos assim" ou mudar o rumo da conversa já mostra apoio ativo.',
          },
        ],
      },
    ],
  },
  {
    id: 'friend',
    label: 'Amigo',
    introduction: 'Algum amigo se assumiu, e agora?',
    scenarios: [
      {
        id: 'friend-first-step',
        title: 'O que fazer primeiro?',
        items: [
          'Manter a calma e respirar.',
          'Perguntar como a pessoa se sente sobre isso.',
          'Mostrar que você continua sendo amigo dela e que pode contar com você.',
          'Perguntar se pode falar sobre isso com outras pessoas ou se fica entre vocês.',
        ],
      },
      {
        id: 'friend-pronouns',
        title: 'Errei o pronome, e agora?',
        items: [
          'Pedir desculpas, corrigir e continuar a conversa.',
          'Não precisa fazer um discurso, só se esforçar para não errar de novo.',
        ],
      },
      {
        id: 'friend-mistake',
        title: 'Falei besteira, o que eu faço?',
        items: [
          'Pedir desculpas e ouvir o que a pessoa tem a dizer.',
          'Entender que não ter falado por mal não significa que não machucou.',
          'Evitar repetir o que falou e não colocar a culpa na pessoa por ter ficado magoada.',
        ],
      },
      {
        id: 'friend-support',
        title: 'Como apoiar de forma simples',
        items: [
          'Perguntar para o amigo se tem algo que você possa fazer.',
          {
            text: 'Se acontecer alguma situação, você deve ajudar seu amigo. Como:',
            subItems: [
              'Oferecer refúgio/abrigo caso tenha sido expulso de casa (se puder, é claro);',
              'Acolher em momentos difíceis;',
              'Ser um ombro pra chorar;',
              'Continuar chamando para sair e fazer as coisas que vocês já faziam.',
            ],
          },
        ],
      },
      {
        id: 'friend-offensive-joke',
        title: 'Presenciar uma "piada" ofensiva na roda de amigos',
        items: [
          {
            label: 'Situação',
            text: 'Alguém do grupo solta uma piada com estereótipos LGBTQIAPN+ esperando risadas.',
          },
          {
            label: 'Como agir',
            text: 'Corte o clima de validação na hora: não ria e diga algo direto como "Essa piada já deu" ou "Não tem graça". Amizade também envolve manter o espaço seguro para todos.',
          },
        ],
      },
    ],
  },
  {
    id: 'acquaintance',
    label: 'Conhecido',
    introduction: 'Algum conhecido se assumiu, e agora?',
    scenarios: [
      {
        id: 'acquaintance-first-step',
        title: 'O que fazer primeiro?',
        items: [
          'Manter a calma e respirar.',
          'Tratar a pessoa com naturalidade e respeito.',
          'Se ela quiser conversar, ouvir o que tem a dizer.',
          'Não fazer perguntas íntimas só por curiosidade (você não precisa saber de tudo).',
        ],
      },
      {
        id: 'acquaintance-pronouns',
        title: 'Errei o pronome, e agora?',
        items: [
          'Pedir desculpas, corrigir e continuar a conversa.',
          'Se não souber como chamar a pessoa, perguntar de forma discreta e respeitosa.',
          'Se esforçar para usar o nome e os pronomes certos.',
        ],
      },
      {
        id: 'acquaintance-mistake',
        title: 'Falei besteira, o que eu faço?',
        items: [
          'Pedir desculpas e ouvir o que incomodou a pessoa.',
          'Não tentar justificar com "era só brincadeira".',
          'Buscar entender e não repetir o que falou.',
        ],
      },
      {
        id: 'acquaintance-support',
        title: 'Como apoiar de forma simples',
        items: [
          'Respeitar a pessoa mesmo que vocês não sejam próximos.',
          'Não espalhar o que ela contou para outras pessoas.',
          {
            text: 'Se acontecer alguma situação, você pode ajudar. Como:',
            subItems: [
              'Não participar de piadas e comentários preconceituosos;',
              'Oferecer ajuda caso a pessoa esteja passando por uma situação difícil;',
              'Incluir a pessoa nas conversas e atividades.',
            ],
          },
        ],
      },
    ],
  },
]
