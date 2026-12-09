import { EMERGENCY_TITLE } from '../../data/siteContent'
import './EmergencyPage.css'

const URGENT_CONTACTS = [
  {
    phone: '190',
    name: 'Polícia Militar',
    description: 'Ameaças, agressões ou violência acontecendo neste momento.',
    guidance:
      'Se puder, vá para um local seguro e informe à central onde está e o que está acontecendo. Não confronte o agressor.',
  },
  {
    phone: '192',
    name: 'SAMU',
    description:
      'Emergências médicas, ferimentos graves, desmaios ou tentativa de suicídio.',
    guidance:
      'Informe o endereço, o que aconteceu e quantas pessoas precisam de ajuda. Siga as orientações da equipe.',
    source: {
      label: 'Ministério da Saúde: SAMU 192',
      href: 'https://www.gov.br/saude/pt-br/composicao/saes/samu-192',
    },
  },
  {
    phone: '193',
    name: 'Corpo de Bombeiros',
    description: 'Incêndios, salvamentos, resgates e pessoas presas.',
    guidance:
      'Diga o endereço e descreva o risco. Afaste-se do perigo e siga as orientações recebidas.',
  },
  {
    phone: '188',
    name: 'CVV',
    description: 'Apoio emocional gratuito, disponível 24 horas.',
    guidance:
      'Ligue para conversar em momentos de sofrimento emocional. Se houver risco imediato à vida, acione o 192 ou o 190.',
    source: {
      label: 'CVV',
      href: 'https://cvv.org.br/',
    },
  },
]

function EmergencyPage() {
  return (
    <main className="emergency-page">
      <div className="emergency-page__content">
        <h1 className="emergency-page__title">{EMERGENCY_TITLE}</h1>
        <p className="emergency-page__intro">
          Se você ou outra pessoa estiver em perigo, procure um local seguro e
          peça ajuda. Se não puder ligar, peça a alguém de confiança para fazer
          isso por você.
        </p>

        <section
          className="emergency-page__section"
          aria-labelledby="emergency-urgent-title"
        >
          <h2 className="emergency-page__section-title" id="emergency-urgent-title">
            1. Risco imediato e urgência (24h)
          </h2>
          <div className="emergency-page__contact-grid">
            {URGENT_CONTACTS.map((contact) => (
              <article className="emergency-contact" key={contact.phone}>
                <h3 className="emergency-contact__title">{contact.name}</h3>
                <p>{contact.description}</p>
                <p>{contact.guidance}</p>
                <span className="emergency-contact__number-badge">
                  {contact.phone}
                </span>
                {contact.source && (
                  <a
                    className="emergency-contact__source"
                    href={contact.source.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {contact.source.label}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section
          className="emergency-page__section"
          aria-labelledby="emergency-report-title"
        >
          <h2
            className="emergency-page__section-title"
            id="emergency-report-title"
          >
            2. Denúncias de LGBTfobia e direitos humanos (24h)
          </h2>
          <p>
            O Disque 100 recebe denúncias de violações de direitos humanos,
            incluindo contra pessoas LGBTQIA+. Qualquer pessoa pode denunciar,
            seja vítima ou testemunha. O serviço é gratuito e funciona todos os
            dias, inclusive feriados.
          </p>
          <p>
            Ao ligar, conte o que aconteceu, quando e onde. Informe se a
            situação ainda está ocorrendo e compartilhe apenas detalhes que
            souber, sem se colocar em risco para obter provas.
          </p>
          <span className="emergency-contact__number-badge">
            100
          </span>
          <a
            className="emergency-contact__source"
            href="https://www.gov.br/pt-br/servicos/denunciar-violacao-de-direitos-humanos"
            target="_blank"
            rel="noreferrer"
          >
            Informações oficiais sobre o Disque 100
          </a>
          <p className="emergency-page__urgent-note">
            Se a violência estiver acontecendo agora e houver risco imediato,
            priorize sua segurança e ligue para o 190.
          </p>
        </section>
      </div>
    </main>
  )
}

export default EmergencyPage
