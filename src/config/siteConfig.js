
import { reactive } from 'vue'
import { originSuffix } from '../composables/useOrigin.js'

export const siteConfig = reactive({
  brand: {
    officeName: 'Advocacia Claudecir Mariano',
    shortName: 'CLAUDECIR MARIANO',
    professionalName: 'CLAUDECIR MARIANO',
    oab: 'OAB/PR 96.636',
    logo: '/LogoPng010.png',
    initials: 'CM',
    favicon: '/LogoPng010.png',
    developer: 'Kallebe Max',
  },

  theme: {
    primary: 'linear-gradient(135deg, rgb(0, 100, 45), rgb(0, 35, 18), rgb(0, 41, 20))',

    primaryDark: '#0B1511',
    secondary: '#A88955',
    accent: '#D5C5A3',
    surface: '#FFFFFF',
    surfaceSoft: '#F4F3EF',
    text: '#202923',
  },

  hero: {
    eyebrow: '',
    title: 'Advocacia Claudecir Mariano | Direito do Trabalho e Direito Penal',
    highlight: 'defesa dos seus direitos e orientação jurídica',
    subtitle: 'Claudecir Mariano é advogado inscrito na OAB/PR 96.636, com atuação em Direito do Trabalho e Direito Penal, em Londrina/PR.',
    video: '',
    backgroundImage: '/media/BannerOf.png',
    ctaLabel: 'Falar com o advogado',
    highlights: [
      'Direito do Trabalho',
      'Direito Penal',
      'Atendimento em Londrina/PR',
    ],
  },

  contact: {
    phone: '+55 (43) 3361-2449',
    phoneRaw: '4333612449',
    whatsapp: '554333612449',
    whatsappMessage: 'Olá! Gostaria de conversar com o advogado Claudecir Mariano sobre uma questão jurídica.',
    email: '',
    address: 'Rua Minas Gerais, 297, Sala 32, Palácio do Comércio, Londrina/PR',
    city: 'Londrina/PR',
    zipCode: '86010-170',
    businessHours: 'Entre em contato para consultar a disponibilidade de atendimento.',
    emergencyPhone: '554333612449',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Minas+Gerais+297+Sala+32+Palacio+do+Comercio+Londrina+PR',
    mapZoom: 17,
    latitude: -23.31147,
    longitude: -51.15744,
  },

  booking: {
    url: '',
    modes: ['Online', 'Presencial mediante agendamento'],
  },

  documentChecklists: [
    {
      area: 'Direito do Trabalho',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação pessoal',
        'Carteira de Trabalho, se disponível',
        'Contrato de trabalho ou documentos relacionados ao vínculo empregatício',
        'Holerites, comprovantes de pagamento ou rescisão, se disponíveis',
        'Resumo da situação e datas importantes',
      ],
    },
    {
      area: 'Direito Penal',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação pessoal',
        'Número do processo, se houver',
        'Informações sobre eventual investigação ou procedimento criminal',
        'Intimações, notificações ou documentos relacionados ao caso, se disponíveis',
        'Informações sobre prazos ou compromissos judiciais próximos',
      ],
    },
  ],

  professionalProfiles: [
    {
      slug: 'claudecir-mariano',
      registration: 'OAB/PR 96.636',
      education: [
        'Advogado inscrito na Ordem dos Advogados do Brasil, Seccional do Paraná, sob o nº 96.636.',
      ],
      areas: [
        'Direito do Trabalho',
        'Direito Penal',
      ],
      biography: 'Claudecir Mariano é advogado inscrito na OAB/PR sob o nº 96.636, com atuação em Direito do Trabalho e Direito Penal, em Londrina/PR.',
      email: '',
      whatsapp: '554333612449',
    },
  ],

  social: {
    instagram: '',
  },

  linkBio: {
    title: 'Advocacia Claudecir Mariano',
    eyebrow: 'Direito do Trabalho · Direito Penal',
    description: 'Atuação jurídica em Direito do Trabalho e Direito Penal. Atendimento em Londrina/PR.',
    coverImage: '',
    coverAlt: 'Advocacia Claudecir Mariano',
    teamTitle: 'Fale com o advogado',
    whatsappMessage: 'Olá! Vim pelo link da bio da Advocacia Claudecir Mariano e gostaria de atendimento jurídico.',
    quickLinks: [
      {
        label: 'Conheça a atuação',
        description: 'Saiba mais sobre as áreas de Direito do Trabalho e Direito Penal.',
        href: '#atuacao',
        icon: 'mdi-scale-balance',
      },
      {
        label: 'Solicite atendimento',
        description: 'Entre em contato para apresentar sua necessidade jurídica.',
        href: '#contato',
        icon: 'mdi-phone-alert-outline',
      },
      {
        label: 'Como funciona o atendimento',
        description: 'Entenda como iniciar o contato e apresentar sua situação.',
        href: '#como-funciona',
        icon: 'mdi-message-text-outline',
      },
    ],
  },

  products: {
    enabled: false,
    showOnSite: false,
    showOnLinkBio: false,
    eyebrow: '',
    title: '',
    description: '',
    popup: {
      enabled: false,
      delayMs: 9000,
      scrollPercent: 35,
      frequencyDays: false,
      eyebrow: '',
      title: '',
      text: '',
      buttonLabel: '',
      dismissLabel: 'Agora não',
      allLabel: '',
    },
    discount: {
      enabled: false,
      percent: 0,
      label: 'de desconto',
      coupon: '',
      endsAt: '',
    },
    toast: {
      enabled: false,
      firstDelayMs: 1000,
      intervalMs: 5000,
      durationMs: 7000,
      maxShows: 0,
      stopWhenDismissed: false,
      buttonLabel: '',
      messages: [],
    },
    page: {
      enabled: false,
      path: '/produtos',
      navLabel: 'Produtos',
      eyebrow: '',
      title: '',
      lead: '',
      chips: [],
      buyLabel: '',
      questionsLabel: '',
      proof: {
        stats: [],
        testimonials: [],
      },
      methodTitle: '',
      methodLead: '',
      steps: [],
      offerTitle: '',
      offerNote: '',
      guarantee: '',
      faqTitle: '',
      faq: [],
      finalTitle: '',
      finalText: '',
      disclaimer: '',
    },
    items: [],
  },

  quiz: {
    enabled: true,
    showOnSite: true,
    showOnLinkBio: true,
    buttonLabel: 'Solicitar atendimento',
    buttonDescription: 'Conte um pouco sobre sua necessidade para direcionarmos seu contato.',
    pageTitle: 'Como podemos ajudar?',
    pageIntro: 'Responda a cinco perguntas iniciais para organizar suas informações e facilitar o primeiro contato com a Advocacia Claudecir Mariano.',
    estimatedTime: '2 a 3 minutos',
    privacyNote: 'Informe somente o necessário para iniciar o atendimento. Evite compartilhar senhas, códigos de segurança ou informações sigilosas desnecessárias. As respostas não são armazenadas pelo questionário: você decide se deseja encaminhá-las pelo WhatsApp.',
    whatsapp: '554333612449',
    requireConsent: true,
    consentText: 'Autorizo o envio das informações fornecidas para o WhatsApp da Advocacia Claudecir Mariano, com a finalidade de solicitar atendimento jurídico.',
    messageIntro: 'Olá! Preenchi o formulário do site da Advocacia Claudecir Mariano. Seguem minhas informações iniciais:',
    finishTitle: 'Informações organizadas!',
    finishText: 'Confira suas respostas e toque no botão para encaminhar sua solicitação pelo WhatsApp.',
    finishButton: 'Enviar solicitação pelo WhatsApp',

    questions: [
      {
        id: 'nome',
        label: 'Nome de quem está entrando em contato',
        title: 'Como podemos te chamar?',
        help: 'Informe seu nome para facilitar o atendimento.',
        type: 'text',
        placeholder: 'Seu nome completo',
        required: true,
        icon: 'mdi-account-outline',
      },
      {
        id: 'quem',
        label: 'Área jurídica',
        title: 'Sobre qual assunto deseja conversar?',
        help: 'Selecione a área mais relacionada à sua necessidade.',
        type: 'single',
        required: true,
        icon: 'mdi-scale-balance',
        options: [
          { label: 'Direito do Trabalho', value: 'direito_trabalho' },
          { label: 'Direito Penal', value: 'direito_penal' },
          { label: 'Não sei identificar a área', value: 'nao_sei' },
        ],
      },
      {
        id: 'area',
        label: 'Localidade',
        title: 'Onde você precisa de atendimento?',
        help: 'O escritório está localizado em Londrina/PR.',
        type: 'single',
        required: true,
        icon: 'mdi-map-marker-outline',
        options: [
          { label: 'Londrina/PR', value: 'londrina_pr' },
          { label: 'Outra cidade do Paraná', value: 'outra_cidade_pr' },
          { label: 'Outro estado', value: 'outro_estado' },
        ],
      },
      {
        id: 'situacao',
        label: 'Resumo da necessidade',
        title: 'Conte brevemente o que aconteceu.',
        help: 'Explique sua situação de forma resumida. Evite compartilhar informações sigilosas neste primeiro contato.',
        type: 'textarea',
        placeholder: 'Descreva brevemente sua situação...',
        required: true,
        icon: 'mdi-text-box-outline',
      },
      {
        id: 'local',
        label: 'Telefone para retorno',
        title: 'Qual telefone podemos utilizar para falar com você?',
        help: 'Informe um número com DDD.',
        type: 'phone',
        placeholder: '(00) 00000-0000',
        required: true,
        icon: 'mdi-phone-outline',
      },
    ],
  },

  privacy: {
    enabled: true,
    lastUpdate: '08/12/2026',
    controllerName: 'Advocacia Claudecir Mariano',
    document: '',
    contactEmail: '',
    retentionNote: 'As informações encaminhadas pelo WhatsApp serão utilizadas para responder à solicitação de atendimento e observar as obrigações legais e profissionais aplicáveis.',
  },

  analytics: {
    enabled: false,
    ga4Id: '',
    metaPixelId: '',
    bannerTitle: 'Sua privacidade',
    bannerText: 'Podemos utilizar tecnologias de medição para compreender o uso do site e melhorar a experiência. Elas só serão ativadas se você permitir.',
  },

  blog: {
    enabled: false,
    title: 'Conteúdos jurídicos',
    eyebrow: 'Informação jurídica',
    description: 'Informações gerais sobre Direito do Trabalho e Direito Penal.',
    showOnHome: false,
    disclaimer: 'Conteúdo informativo e geral. Não substitui a análise individual de um caso por profissional habilitado.',
    posts: [],
  },

  conversion: {
    originInMessage: true,
    floatingWhatsapp: {
      enabled: true,
    },
    sectionMessages: {
      areas: 'Olá! Estava conhecendo a atuação da Advocacia Claudecir Mariano e gostaria de conversar.',
      produtos: 'Olá! Vim pelo site e gostaria de mais informações.',
      equipe: 'Olá! Gostaria de falar com o advogado Claudecir Mariano.',
      artigos: 'Olá! Vim pelo site e gostaria de orientação jurídica.',
      avaliacoes: 'Olá! Vim pelo site e gostaria de atendimento.',
      contato: 'Olá! Preciso de atendimento jurídico. Gostaria de conversar.',
    },
  },

  googleReviews: {
    enabled: false,
    showOnLinkBio: false,
    endpoint: '/api/google-reviews',
    title: 'Avaliações no Google',
    description: 'Consulte as avaliações públicas do perfil profissional.',
    profileUrl: 'https://www.google.com/maps/search/?api=1&query=Advocacia+Claudecir+Mariano+Londrina+PR',
    writeReviewUrl: '',
  },

  about: {
    title: 'Atuação jurídica em Direito do Trabalho e Direito Penal',
    photo: '/media/Banner5.png',
    photoAlt: 'Advocacia Claudecir Mariano',
    text: 'Claudecir Mariano é advogado inscrito na OAB/PR sob o nº 96.636 e atua nas áreas de Direito do Trabalho e Direito Penal, com escritório localizado em Londrina/PR.',
    subtitle: 'Direito do Trabalho e Direito Penal.',
    cards: [
      {
        icon: 'fa-solid fa-scale-balanced',
        title: 'Atuação jurídica',
        desc: 'Análise das particularidades de cada demanda e das questões apresentadas.',
      },
      {
        icon: 'fa-solid fa-chess',
        title: 'Análise individual',
        desc: 'Cada situação é examinada conforme suas circunstâncias e elementos disponíveis.',
      },
      {
        icon: 'fa-solid fa-hand-holding-heart',
        title: 'Atendimento humanizado',
        desc: 'Escuta, respeito e comunicação clara durante o atendimento.',
      },
      {
        icon: 'fa-solid fa-clock',
        title: 'Atendimento personalizado',
        desc: 'Contato direcionado às necessidades jurídicas de cada pessoa.',
      },
    ],
  },

  practiceAreas: [
    {
      slug: 'direito-do-trabalho',
      page: true,
      title: 'Direito do Trabalho',
      description: 'Atuação jurídica em questões relacionadas às relações de trabalho e aos direitos trabalhistas.',
      icon: 'fa-solid fa-briefcase',
      pageTitle: 'Direito do Trabalho',
      intro: 'Atuação jurídica voltada às relações de trabalho, considerando as circunstâncias de cada vínculo profissional e os direitos envolvidos.',
      topics: [
        'Questões relacionadas ao vínculo empregatício',
        'Análise de contratos de trabalho',
        'Verbas trabalhistas e rescisórias',
        'Orientação sobre direitos e obrigações trabalhistas',
      ],
      faq: [
        {
          question: 'Posso buscar orientação sobre uma rescisão trabalhista?',
          answer: 'Sim. Você pode iniciar o contato apresentando resumidamente a situação e os documentos disponíveis para avaliação.',
        },
      ],
    },
    {
      slug: 'direito-penal',
      page: true,
      title: 'Direito Penal',
      description: 'Atuação jurídica em questões criminais, com análise das particularidades de cada situação.',
      icon: 'fa-solid fa-scale-balanced',
      pageTitle: 'Direito Penal',
      intro: 'Atuação jurídica em questões relacionadas ao Direito Penal, considerando os fatos apresentados, os documentos disponíveis e as circunstâncias de cada caso.',
      topics: [
        'Orientação em questões criminais',
        'Análise de procedimentos e processos criminais',
        'Acompanhamento de questões relacionadas à investigação criminal',
        'Defesa técnica e orientação jurídica',
      ],
      faq: [
        {
          question: 'Posso entrar em contato mesmo sem ter um processo?',
          answer: 'Sim. Você pode apresentar sua situação inicial para que seja avaliada a necessidade de orientação jurídica.',
        },
      ],
    },
  ],

  serviceJourney: [
    {
      icon: 'mdi-message-text-outline',
      title: 'Primeiro contato',
      text: 'Entre em contato pelo WhatsApp ou preencha o questionário para apresentar suas informações iniciais.',
    },
    {
      icon: 'mdi-file-search-outline',
      title: 'Análise inicial',
      text: 'As informações e os documentos pertinentes são considerados para compreender a demanda apresentada.',
    },
    {
      icon: 'mdi-scale-balance',
      title: 'Orientação jurídica',
      text: 'Após a análise, são apresentados os caminhos jurídicos possíveis e as condições para eventual atuação.',
    },
  ],

  faq: [
    {
      question: 'Quais são as áreas de atuação do advogado?',
      answer: 'Claudecir Mariano informa atuação em Direito do Trabalho e Direito Penal.',
    },
    {
      question: 'Como entrar em contato com o escritório?',
      answer: 'Pelo telefone +55 (43) 3361-2449. O contato pode ser utilizado para solicitar atendimento jurídico.',
    },
    {
      question: 'Onde fica o escritório?',
      answer: 'Na Rua Minas Gerais, 297, Sala 32, Edifício Palácio do Comércio, Londrina/PR.',
    },
    {
      question: 'Posso iniciar o contato sem documentação completa?',
      answer: 'Sim. Você pode iniciar o contato com um breve resumo da situação. A documentação necessária será avaliada conforme o assunto.',
    },
    {
      question: 'Quais informações ajudam no primeiro contato?',
      answer: 'Nome, área jurídica relacionada, resumo da situação e telefone para retorno.',
    },
    {
      question: 'O escritório garante resultado no processo?',
      answer: 'Não há garantia de resultado. Cada caso depende de seus elementos, das circunstâncias envolvidas e das decisões das autoridades competentes.',
    },
    {
      question: 'O atendimento pode começar pelo telefone?',
      answer: 'Sim. Você pode iniciar o contato pelo telefone disponibilizado no site para solicitar atendimento.',
    },
    {
      question: 'As informações do questionário ficam salvas no site?',
      answer: 'O questionário foi configurado para organizar as respostas e permitir o envio voluntário pelo WhatsApp. A implementação técnica e a política de privacidade devem ser observadas.',
    },
  ],

  team: [
    {
      name: 'Claudecir Mariano',
      role: 'Advogado',
      description: 'Advogado inscrito na OAB/PR 96.636. Atuação em Direito do Trabalho e Direito Penal, em Londrina/PR.',
      photo: '/IMGADV/9.jpg',
      instagram: '',
      linkedin: '',
    },
  ],

  testimonials: [],

  seo: {
    title: 'Claudecir Mariano | Advogado em Londrina/PR',
    description: 'Advocacia Claudecir Mariano. Direito do Trabalho e Direito Penal em Londrina/PR. OAB/PR 96.636. Entre em contato: (43) 3361-2449.',
    siteUrl: '',
    ogImage: '/og1.png',
    ogImageAlt: 'Advocacia Claudecir Mariano',
  },

  whatsappWidget: {
    messages: [
      'Precisa de orientação jurídica? Entre em contato com Claudecir Mariano.',
      'Atuação em Direito do Trabalho e Direito Penal.',
    ],
    firstDelay: 12000,
    interval: 60000,
  },
})

export const whatsappUrl = customMessage => {
  const base = customMessage || siteConfig.contact.whatsappMessage
  const origin = siteConfig.conversion?.originInMessage && !base.includes('(Origem:') ? originSuffix() : ''
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(base + origin)}`
}
