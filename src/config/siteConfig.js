import { reactive } from 'vue'
import { originSuffix } from '../composables/useOrigin.js'

export const siteConfig = reactive({
  // ──────────────────────────────────────────────────────────────────────
  // MARCA
  // ──────────────────────────────────────────────────────────────────────
  brand: {
    officeName: 'Nascimento Advocacia',
    shortName: 'Nascimento',
    professionalName: 'Cinthya Nascimento',
    oab: 'OAB/SP 217.591',
    logo: '/LogoPng07.png',
    initials: 'NA',
    favicon: '/LogoPng07.png',
    developer: 'Kallebe Max',
  },
  // ──────────────────────────────────────────────────────────────────────
  // CORES (CONFIRMAR identidade do cliente)
  // ──────────────────────────────────────────────────────────────────────
  theme: {
    primary: '#40240D',
    primaryDark: '#050E1F',
    secondary: '#4a5562',
    accent: '#C9CED6',
    surface: '#FFFFFF',
    surfaceSoft: '#F2F5F9',
    text: '#1A2433',
  },
  // ──────────────────────────────────────────────────────────────────────
  // TOPO DO SITE (CONFIRMAR vídeo e imagem)
  // ──────────────────────────────────────────────────────────────────────
  hero: {
    eyebrow: 'Nascimento Advocacia | 24 anos de experiência',
    title: 'Experiência e Segurança em Direito Previdenciário',
    highlight: 'Direito Previdenciário',
    subtitle: '24 anos de atuação comprometida com a defesa dos seus direitos trabalhistas e previdenciários. Soluções jurídicas estratégicas e personalizadas para garantir sua tranquilidade.',
    video: '/IMG-VIDEOS/Teste.mp4',
    backgroundImage: '/media/BannerOf.png',
    ctaLabel: 'Agendar Consulta',
    highlights: [
      'Direito Previdenciário, Trabalhista e Cível',
      'Abordagem consultiva e humanizada',
      'Atendimento online em todo o Brasil',
    ],
  },
  // ──────────────────────────────────────────────────────────────────────
  // CONTATO E LOCALIZAÇÃO (CONFIRMAR coordenadas e horário)
  // ──────────────────────────────────────────────────────────────────────
  contact: {
    phone: '(12) 99779-3605',
    phoneRaw: '5512997793605',
    landline: '(12) 3645-5761',
    landlineRaw: '551236455761',
    whatsapp: '5512997793605',
    whatsappMessage: 'Olá, vim pelo site do Nascimento Advocacia e gostaria de agendar uma consulta.',
    email: 'cinthya@adv.oabsp.org.br',
    secondaryEmail: 'cinthyan@yahoo.com.br',
    address: 'Rua Ignacio Henrique Romeiro, 74, Chácara da Galega, Pindamonhangaba/SP',
    city: 'Pindamonhangaba/SP',
    zipCode: '12422-120',
    businessHours: '',
    emergencyPhone: '',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Ignacio+Henrique+Romeiro+74+Pindamonhangaba+SP',
    mapZoom: 16,
    latitude: -22.924,
    longitude: -45.462,
  },
  booking: {
    url: '',
    modes: [
      'Presencial',
      'Online',
    ],
  },
  // ──────────────────────────────────────────────────────────────────────
  // DOCUMENTOS (approved: false até revisão)
  // ──────────────────────────────────────────────────────────────────────
  documentChecklists: [
    {
      area: 'Direito previdenciário',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação com foto e CPF',
        'Carteira de trabalho e extrato CNIS (Meu INSS)',
        'Carta de concessão ou de indeferimento do INSS, se houver',
        'Laudos, exames e atestados, quando o pedido envolver saúde ou incapacidade',
        'PPP ou laudos de atividade especial, se houver',
      ],
    },
    {
      area: 'Direito do trabalho',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação com foto e CPF',
        'Carteira de trabalho e contrato, se houver',
        'Holerites, extratos do FGTS e termo de rescisão',
        'Conversas, e-mails e demais provas relacionadas ao caso',
      ],
    },
    {
      area: 'Direito civil',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação com foto e CPF',
        'Contratos, recibos e comprovantes de pagamento',
        'Conversas, e-mails e notificações',
      ],
    },
    {
      area: 'Atendimento Jurídico',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação com foto',
        'Resumo da situação e datas importantes',
        'Qualquer documento que você já tenha sobre o assunto',
      ],
    },
  ],
  // ──────────────────────────────────────────────────────────────────────
  // PERFIL PROFISSIONAL
  // ──────────────────────────────────────────────────────────────────────
  professionalProfiles: [
    {
      slug: 'cinthya-nascimento',
      registration: 'OAB/SP 217.591',
      education: [
        'Pós-graduação em Direito Empresarial',
        'Especialização em Direito do Trabalho',
        'Especialização em Direito Previdenciário',
        'Pós-graduação em Inteligência Artificial aplicada à Advocacia',
        'OAB/SP 217.591: registro regular',
      ],
      areas: [
        'Direito previdenciário',
        'Direito do trabalho',
        'Direito civil',
      ],
      biography: 'Mais de duas décadas de atuação dedicada ao Direito Previdenciário e Trabalhista, com compromisso com a excelência profissional e atualização contínua.',
      email: 'cinthya@adv.oabsp.org.br',
      whatsapp: '',
    },
  ],
  social: {
    instagram: '',
  },
  // ──────────────────────────────────────────────────────────────────────
  // LINK NA BIO
  // ──────────────────────────────────────────────────────────────────────
  linkBio: {
    title: 'Nascimento Advocacia',
    eyebrow: 'Previdenciário · Trabalhista · Cível',
    description: '24 anos de experiência no Vale do Paraíba.',
    coverImage: '',
    coverAlt: '',
    teamTitle: 'Fale com o escritório',
    whatsappMessage: 'Olá! Vim pelo link da bio e gostaria de agendar uma consulta.',
    quickLinks: [
      {
        label: 'Conheça o escritório',
        description: 'Direito Previdenciário, Trabalhista e Cível.',
        href: '#inicio',
        icon: 'mdi-web',
      },
      {
        label: 'Entre em contato',
        description: 'Atendimento em Pindamonhangaba/SP e online em todo o Brasil.',
        href: '#contato',
        icon: 'mdi-message-text-outline',
      },
    ],
  },
  // ──────────────────────────────────────────────────────────────────────
  // PRODUTOS (desligado)
  // ──────────────────────────────────────────────────────────────────────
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
  // ──────────────────────────────────────────────────────────────────────
  // QUESTIONÁRIO (/ajuda)
  // ──────────────────────────────────────────────────────────────────────
  quiz: {
    enabled: true,
    showOnSite: true,
    showOnLinkBio: true,
    buttonLabel: 'Responder questionário',
    buttonDescription: 'Leva cerca de 3 minutos e agiliza seu atendimento',
    pageTitle: 'Vamos entender o seu caso',
    pageIntro: 'Responda algumas perguntas rápidas. No final, enviamos tudo organizado para o WhatsApp do escritório.',
    estimatedTime: '3 minutos',
    privacyNote: 'Não envie senhas (inclusive do Meu INSS), códigos SMS nem fotos de documentos. Nada é salvo em servidor: você só envia o que quiser.',
    whatsapp: '',
    requireConsent: true,
    consentText: 'Concordo em compartilhar estas informações com o escritório pelo WhatsApp para receber orientação.',
    messageIntro: 'Olá! Respondi o questionário do site do Nascimento Advocacia. Seguem minhas respostas:',
    finishTitle: 'Tudo pronto!',
    finishText: 'Confira o resumo e toque no botão para enviar suas respostas pelo WhatsApp.',
    finishButton: 'Enviar respostas pelo WhatsApp',
    questions: [
      {
        id: 'nome',
        label: 'Nome',
        title: 'Como podemos te chamar?',
        help: 'Para começar a conversa.',
        type: 'text',
        placeholder: 'Seu nome',
        required: true,
        icon: 'mdi-account-outline',
      },
      {
        id: 'quem',
        label: 'Perfil de quem pede ajuda',
        title: 'Quem está pedindo ajuda?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-account-group-outline',
        options: [
          'Eu mesmo(a)',
          'Trabalhador(a) ou ex-empregado(a)',
          'Aposentado(a) ou pensionista',
          'Empresa ou empreendedor',
          'Familiar em nome de alguém',
        ],
      },
      {
        id: 'area',
        label: 'Assunto',
        title: 'Sobre qual assunto você precisa de ajuda?',
        icon: 'mdi-scale-balance',
        options: [
          {
            label: 'Pedir um benefício ou aposentadoria',
            value: 'concessao',
          },
          {
            label: 'O INSS negou meu benefício',
            value: 'negado',
          },
          {
            label: 'Revisão ou planejamento da aposentadoria',
            value: 'revisao',
          },
          {
            label: 'Questão trabalhista',
            value: 'trabalho',
          },
          {
            label: 'Questão cível (contratos, cobranças, indenizações)',
            value: 'civel',
          },
          {
            label: 'Outro assunto / não sei',
            value: 'outro',
          },
        ],
        type: 'single',
        required: true,
        help: 'Escolha a opção que mais se aproxima.',
      },
      {
        id: 'beneficio',
        label: 'Benefício',
        title: 'Qual benefício?',
        icon: 'mdi-card-account-details-outline',
        options: [
          'Aposentadoria por idade ou tempo de contribuição',
          'Aposentadoria especial',
          'Benefício por incapacidade',
          'Pensão por morte',
          'BPC/LOAS (assistencial)',
          'Outro / não sei',
        ],
        type: 'single',
        required: true,
        help: 'Escolha a opção que mais se aproxima.',
        showIf: {
          question: 'area',
          is: [
            'concessao',
            'negado',
            'revisao',
          ],
        },
      },
      {
        id: 'negativa',
        label: 'Data da negativa',
        title: 'Há quanto tempo foi a negativa?',
        icon: 'mdi-calendar-alert',
        options: [
          'Menos de 30 dias',
          'Mais de 30 dias',
          'Não sei',
        ],
        type: 'single',
        required: true,
        help: 'Escolha a opção que mais se aproxima.',
        showIf: {
          question: 'area',
          is: [
            'negado',
          ],
        },
      },
      {
        id: 'inss_pedido',
        label: 'Pedido no INSS',
        title: 'Você já fez o pedido no INSS?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-file-send-outline',
        showIf: {
          question: 'area',
          is: [
            'concessao',
            'revisao',
          ],
        },
        options: [
          'Ainda não',
          'Sim, está em análise',
          'Sim, foi aprovado',
          'Sim, foi negado',
          'Não sei',
        ],
      },
      {
        id: 'contribuicao',
        label: 'Tempo de contribuição',
        title: 'Quanto tempo de contribuição você tem, aproximadamente?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-timer-sand',
        showIf: {
          question: 'area',
          is: [
            'concessao',
            'revisao',
          ],
        },
        options: [
          'Menos de 15 anos',
          'De 15 a 25 anos',
          'Mais de 25 anos',
          'Não sei',
        ],
      },
      {
        id: 'especial',
        label: 'Atividade especial',
        title: 'Você trabalhou exposto(a) a agentes nocivos ou em atividade de risco?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-hard-hat',
        showIf: {
          question: 'area',
          is: [
            'concessao',
            'revisao',
          ],
        },
        options: [
          'Sim',
          'Não',
          'Não sei',
        ],
      },
      {
        id: 'laudos',
        label: 'Documentos médicos',
        title: 'Você tem laudos ou relatórios médicos?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-clipboard-pulse-outline',
        showIf: {
          question: 'area',
          is: [
            'negado',
          ],
        },
        options: [
          'Sim',
          'Não',
          'Não se aplica',
        ],
      },
      {
        id: 'trabalho_situacao',
        label: 'Situação no emprego',
        title: 'Você ainda trabalha nessa empresa?',
        icon: 'mdi-briefcase-outline',
        options: [
          'Sim, ainda trabalho',
          'Fui demitido(a)',
          'Pedi demissão',
          'Sou empregador / empresa',
        ],
        type: 'single',
        required: true,
        help: 'Escolha a opção que mais se aproxima.',
        showIf: {
          question: 'area',
          is: [
            'trabalho',
          ],
        },
      },
      {
        id: 'trabalho_tipo',
        label: 'Problema trabalhista',
        title: 'O que aconteceu?',
        icon: 'mdi-alert-circle-outline',
        options: [
          'Verbas rescisórias ou valores não pagos',
          'Horas extras ou adicionais',
          'Trabalho sem carteira assinada',
          'Assédio ou situação grave',
          'Acidente ou doença do trabalho',
          'Outro / não sei',
        ],
        type: 'single',
        required: true,
        help: 'Escolha a opção que mais se aproxima.',
        showIf: {
          question: 'area',
          is: [
            'trabalho',
          ],
        },
      },
      {
        id: 'processo',
        label: 'Número do processo ou benefício',
        title: 'Tem o número de algum processo ou benefício?',
        help: 'Opcional.',
        type: 'text',
        placeholder: 'Número (opcional)',
        required: false,
        icon: 'mdi-file-document-outline',
      },
      {
        id: 'urgencia',
        label: 'Prazo ou urgência',
        title: 'Há audiência, perícia ou prazo próximo?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-alarm',
        options: [
          {
            label: 'Sim, nos próximos dias',
            value: 'dias',
          },
          {
            label: 'Sim, nas próximas semanas',
            value: 'semanas',
          },
          {
            label: 'Não que eu saiba',
            value: 'nao',
          },
        ],
      },
      {
        id: 'data_prazo',
        label: 'Data',
        title: 'Você sabe a data?',
        help: 'Se não souber, deixe em branco.',
        type: 'text',
        placeholder: 'Ex.: 25/01',
        required: false,
        icon: 'mdi-calendar',
        showIf: {
          question: 'urgencia',
          is: [
            'dias',
            'semanas',
          ],
        },
      },
      {
        id: 'atendimento',
        label: 'Formato preferido',
        title: 'Como prefere ser atendido?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-video-outline',
        options: [
          'Online (WhatsApp ou vídeo)',
          'Presencial em Pindamonhangaba',
          'Tanto faz',
        ],
      },
      {
        id: 'civel_tipo',
        label: 'Assunto cível',
        title: 'O que você precisa resolver?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-file-document-edit-outline',
        showIf: {
          question: 'area',
          is: [
            'civel',
          ],
        },
        options: [
          'Contrato',
          'Cobrança ou dívida',
          'Indenização',
          'Problema com produto ou serviço',
          'Outro / não sei',
        ],
      },
      {
        id: 'relato',
        label: 'Resumo do caso',
        title: 'Quer contar em poucas palavras a situação?',
        help: 'Opcional.',
        type: 'textarea',
        placeholder: 'Ex.: O INSS negou meu pedido...',
        required: false,
        icon: 'mdi-text-box-outline',
      },
      {
        id: 'telefone',
        label: 'Telefone para retorno',
        title: 'Qual o melhor telefone?',
        help: 'Com DDD.',
        type: 'phone',
        placeholder: '(00) 00000-0000',
        required: true,
        icon: 'mdi-phone-outline',
      },
      {
        id: 'horario',
        label: 'Melhor horário',
        title: 'Qual o melhor horário para falarmos?',
        icon: 'mdi-clock-outline',
        options: [
          'Manhã',
          'Tarde',
          'Noite',
          'Tanto faz',
        ],
        type: 'single',
        required: true,
        help: 'Escolha a opção que mais se aproxima.',
      },
    ],
  },
  // ──────────────────────────────────────────────────────────────────────
  // PRIVACIDADE E COOKIES
  // ──────────────────────────────────────────────────────────────────────
  privacy: {
    enabled: true,
    lastUpdate: '22/12/2026',
    controllerName: 'Nascimento Advocacia',
    document: 'OAB/SP 217.591',
    contactEmail: '',
    retentionNote: 'Mantemos as informações pelo tempo necessário para o atendimento solicitado e para cumprir obrigações legais e profissionais.',
  },
  analytics: {
    enabled: false,
    ga4Id: '',
    metaPixelId: '',
    bannerTitle: 'Sua privacidade',
    bannerText: 'Usamos cookies de medição para entender como o site é usado e melhorar o atendimento. Eles só são ativados se você aceitar.',
  },
  // ──────────────────────────────────────────────────────────────────────
  // ARTIGOS (desligado)
  // ──────────────────────────────────────────────────────────────────────
  blog: {
    enabled: false,
    title: 'Artigos',
    eyebrow: 'Informação jurídica',
    description: 'Conteúdos informativos sobre Direito Previdenciário, Trabalhista e Cível.',
    showOnHome: false,
    disclaimer: 'Conteúdo informativo, de caráter geral. Não substitui a análise do caso por advogado(a).',
    posts: [],
  },
  // ──────────────────────────────────────────────────────────────────────
  // CONVERSÃO
  // ──────────────────────────────────────────────────────────────────────
  conversion: {
    originInMessage: true,
    floatingWhatsapp: {
      enabled: true,
    },
    sectionMessages: {
      areas: 'Olá! Estava vendo as áreas de atuação no site e gostaria de orientação.',
      produtos: 'Olá! Vim pelo site e gostaria de saber mais.',
      equipe: 'Olá! Conheci o escritório pelo site e gostaria de agendar uma consulta.',
      artigos: 'Olá! Li os artigos do site e tenho uma dúvida sobre o meu caso.',
      avaliacoes: 'Olá! Vi as avaliações do escritório e gostaria de atendimento.',
      contato: 'Olá! Vim pela seção de contato do site e preciso de orientação jurídica.',
    },
  },
  // ──────────────────────────────────────────────────────────────────────
  // AVALIAÇÕES (ligar após conectar o perfil do cliente)
  // ──────────────────────────────────────────────────────────────────────
  googleReviews: {
    enabled: false,
    showOnLinkBio: false,
    endpoint: '/api/google-reviews',
    title: 'Avaliações no Google',
    description: 'Confira a opinião de quem já foi atendido por nosso escritório.',
    profileUrl: 'https://www.google.com/maps/search/?api=1&query=Nascimento+Advocacia+Pindamonhangaba',
    writeReviewUrl: '',
  },
  // ──────────────────────────────────────────────────────────────────────
  // SOBRE
  // ──────────────────────────────────────────────────────────────────────
  about: {
    title: 'Por que escolher o Nascimento Advocacia?',
    photo: '/media/Banner01.png',
    photoAlt: 'Nascimento Advocacia',
    text: 'Nossa atuação é pautada pela experiência, ética e compromisso em oferecer soluções jurídicas que atendam às suas necessidades específicas. Cada caso é analisado de forma individualizada. São 24 anos de atuação em Direito Previdenciário e Trabalhista, com abordagem consultiva e humanizada, atualização constante com inovação tecnológica, compromisso ético e gestão profissional, buscando agilidade e eficiência na resolução de questões.',
    subtitle: 'Compromisso com a excelência profissional e atualização contínua.',
    cards: [
      {
        icon: 'fa-solid fa-briefcase',
        title: '24 anos de experiência',
        desc: 'Mais de duas décadas em Direito Previdenciário e Trabalhista.',
      },
      {
        icon: 'fa-solid fa-handshake-angle',
        title: 'Atendimento humanizado',
        desc: 'Abordagem consultiva e soluções personalizadas.',
      },
      {
        icon: 'fa-solid fa-gavel',
        title: 'Ética e gestão',
        desc: 'Compromisso ético e gestão profissional.',
      },
      {
        icon: 'fa-solid fa-lightbulb',
        title: 'Inovação',
        desc: 'Atualização constante, com pós-graduação em IA aplicada à advocacia.',
      },
    ],
  },
  // ──────────────────────────────────────────────────────────────────────
  // ÁREAS DE ATUAÇÃO
  // ──────────────────────────────────────────────────────────────────────
  practiceAreas: [
    {
      slug: 'concessao-de-beneficios',
      page: true,
      title: 'Concessão de benefícios',
      description: 'Orientação completa para obtenção de benefícios assistenciais e previdenciários, com análise detalhada da sua situação.',
      icon: 'fa-solid fa-file-circle-check',
      pageTitle: 'Benefícios do INSS em Pindamonhangaba',
      intro: 'A dúvida sobre a aprovação de um benefício gera ansiedade. O escritório analisa a sua situação e a documentação antes de definir o caminho.',
      topics: [
        'Aposentadorias, incluindo a especial',
        'Benefícios por incapacidade',
        'Pensão por morte',
        'Benefícios assistenciais (BPC/LOAS)',
      ],
      faq: [
        {
          question: 'Preciso de documentos para a análise?',
          answer: 'Sim. Em geral, documento com foto, CPF, carteira de trabalho e extrato CNIS.',
        },
        {
          question: 'Como sei a qual benefício tenho direito?',
          answer: 'Depende do histórico de contribuições, da idade e da situação de cada pessoa. O escritório faz essa análise individualmente.',
        },
        {
          question: 'O escritório trata de benefícios assistenciais?',
          answer: 'Sim. A atuação abrange benefícios previdenciários e assistenciais.',
        },
      ],
    },
    {
      slug: 'revisao-de-beneficios',
      page: true,
      title: 'Revisão de benefícios',
      description: 'Avaliação técnica para revisão de aposentadorias e benefícios, em busca dos seus direitos.',
      icon: 'fa-solid fa-magnifying-glass-chart',
      pageTitle: 'Revisão de aposentadoria e planejamento previdenciário',
      intro: 'Revisões e planejamento previdenciário requerem análise técnica e estratégica.',
      topics: [
        'Revisão de aposentadorias',
        'Revisão de outros benefícios',
        'Planejamento previdenciário',
      ],
      faq: [
        {
          question: 'Toda aposentadoria pode ser revisada?',
          answer: 'Não. É preciso analisar o caso, os prazos e se a revisão é vantajosa.',
        },
        {
          question: 'O que é planejamento previdenciário?',
          answer: 'É a análise do histórico de contribuições para entender as opções de aposentadoria antes de fazer o pedido.',
        },
        {
          question: 'Trabalhei em atividade especial. Isso faz diferença?',
          answer: 'Pode fazer. É preciso analisar os períodos e os documentos, como o PPP.',
        },
      ],
    },
    {
      slug: 'recursos-e-acoes-judiciais',
      page: true,
      title: 'Recursos e ações judiciais',
      description: 'Acompanhamento estratégico em processos administrativos e judiciais junto ao INSS.',
      icon: 'fa-solid fa-scale-balanced',
      pageTitle: 'Benefício negado pelo INSS: recursos e ações judiciais',
      intro: 'A negativa de um benefício pode comprometer o sustento da família e exige orientação especializada.',
      topics: [
        'Recurso administrativo',
        'Ação judicial',
        'Acompanhamento de prazos e perícias',
      ],
      faq: [
        {
          question: 'O INSS negou meu pedido. E agora?',
          answer: 'Guarde a carta de indeferimento e procure orientação logo, pois há prazos.',
        },
        {
          question: 'Preciso recorrer no INSS antes de entrar com ação?',
          answer: 'Depende do caso. A advogada avalia o caminho adequado.',
        },
        {
          question: 'O escritório garante a concessão?',
          answer: 'Não. Nenhum advogado pode garantir resultado.',
        },
      ],
    },
    {
      slug: 'consultoria-trabalhista',
      page: true,
      title: 'Consultoria trabalhista',
      description: 'Assessoria em questões trabalhistas, com foco na proteção dos seus direitos como trabalhador.',
      icon: 'fa-solid fa-briefcase',
      pageTitle: 'Advogado trabalhista em Pindamonhangaba',
      intro: 'As relações de trabalho envolvem regras e prazos importantes. O escritório explica seus direitos e os próximos passos.',
      topics: [
        'Demissões e verbas rescisórias',
        'Horas extras e adicionais',
        'Reconhecimento de vínculo',
      ],
      faq: [
        {
          question: 'Existe prazo para reclamar direitos trabalhistas?',
          answer: 'Sim, há prazos previstos em lei. Quanto antes a situação for analisada, melhor.',
        },
        {
          question: 'Quais documentos devo reunir?',
          answer: 'Carteira de trabalho, holerites, extrato do FGTS, termo de rescisão e conversas relacionadas ao caso.',
        },
        {
          question: 'Posso buscar orientação ainda empregado?',
          answer: 'Sim. A orientação pode ser feita antes de qualquer decisão.',
        },
      ],
    },
    {
      slug: 'direito-civil',
      page: true,
      title: 'Direito civil',
      description: 'Orientação em contratos, cobranças, indenizações e outras questões cíveis.',
      icon: 'fa-solid fa-file-contract',
      pageTitle: 'Advogada cível em Pindamonhangaba',
      intro: 'A advogada analisa cada situação de forma individualizada e orienta sobre os próximos passos.',
      topics: [
        'Contratos',
        'Cobranças e dívidas',
        'Indenizações',
        'Relações de consumo',
      ],
      faq: [
        {
          question: 'Quais documentos devo reunir?',
          answer: 'Contratos, comprovantes de pagamento, conversas e notificações relacionadas ao caso.',
        },
      ],
    },
    {
      slug: 'escritorio-pindamonhangaba',
      page: false,
      title: 'Escritório em Pindamonhangaba',
      description: 'Atendimento presencial na Rua Ignacio Henrique Romeiro, 74, Chácara da Galega, Pindamonhangaba/SP.',
      icon: 'fa-solid fa-building',
    },
  ],
  // ──────────────────────────────────────────────────────────────────────
  // COMO FUNCIONA O ATENDIMENTO
  // ──────────────────────────────────────────────────────────────────────
  serviceJourney: [
    {
      icon: 'mdi-message-text-outline',
      title: 'Contato inicial',
      text: 'Entre em contato via WhatsApp, telefone ou e-mail para agendar sua consulta.',
    },
    {
      icon: 'mdi-account-search-outline',
      title: 'Diagnóstico preliminar',
      text: 'Análise detalhada da sua situação e documentação para compreender suas necessidades.',
    },
    {
      icon: 'mdi-file-sign',
      title: 'Estratégia personalizada',
      text: 'Desenvolvimento de plano de ação jurídico adaptado ao seu caso.',
    },
    {
      icon: 'mdi-progress-check',
      title: 'Acompanhamento contínuo',
      text: 'Suporte durante todo o processo, mantendo você sempre informado.',
    },
  ],
  // ──────────────────────────────────────────────────────────────────────
  // PERGUNTAS FREQUENTES
  // ──────────────────────────────────────────────────────────────────────
  faq: [
    {
      question: 'Como agendar uma consulta?',
      answer: 'Pelo WhatsApp (12) 99779-3605, telefone (12) 3645-5761 ou e-mail cinthya@adv.oabsp.org.br.',
    },
    {
      question: 'Quais são as principais áreas de atuação?',
      answer: 'Direito Previdenciário, Trabalhista e Cível.',
    },
    {
      question: 'Qual é o tempo médio de uma consultoria?',
      answer: 'Varia conforme o caso. Confirme pelo WhatsApp.',
    },
    {
      question: 'O escritório atua em processos administrativos e judiciais?',
      answer: 'Sim, com acompanhamento em processos administrativos e judiciais junto ao INSS.',
    },
    {
      question: 'O escritório atende online?',
      answer: 'Sim, atendemos online em todo o Brasil.',
    },
    {
      question: 'Onde está localizado o escritório?',
      answer: 'Rua Ignacio Henrique Romeiro, 74, Chácara da Galega, Pindamonhangaba/SP, CEP 12422-120.',
    },
    {
      question: 'Há quanto tempo o escritório atua?',
      answer: 'São 24 anos de atuação em Direito Previdenciário e Trabalhista.',
    },
    {
      question: 'O que fazer se o INSS negar meu benefício?',
      answer: 'Guarde a carta de indeferimento e procure orientação o quanto antes para verificar os prazos.',
    },
    {
      question: 'O escritório faz revisão de aposentadoria?',
      answer: 'Sim, com avaliação técnica de aposentadorias e outros benefícios.',
    },
    {
      question: 'Como funciona o atendimento?',
      answer: 'Contato inicial, diagnóstico preliminar, estratégia personalizada e acompanhamento contínuo.',
    },
    {
      question: 'O escritório garante o resultado?',
      answer: 'Não. Nenhum advogado pode garantir resultado.',
    },
  ],
  // ──────────────────────────────────────────────────────────────────────
  // EQUIPE (CONFIRMAR nome e foto)
  // ──────────────────────────────────────────────────────────────────────
  team: [
    {
      name: 'Cinthya Nascimento',
      role: 'Advogada | OAB/SP 217.591',
      description: 'Especialista nas áreas previdenciária (INSS), trabalhista e cível, com 24 anos de atuação em Direito Previdenciário e Trabalhista.',
      photo: '/IMGADV/10.jpg',
      instagram: '',
      linkedin: '',
    },
  ],
  testimonials: [],
  // ──────────────────────────────────────────────────────────────────────
  // SEO (CONFIRMAR domínio e imagem)
  // ──────────────────────────────────────────────────────────────────────
  seo: {
    title: 'Nascimento Advocacia | Previdenciário, Trabalhista e Cível em Pindamonhangaba',
    description: 'Escritório em Pindamonhangaba com 24 anos de experiência em Direito Previdenciário e Trabalhista no Vale do Paraíba. Atendimento online em todo o Brasil. OAB/SP 217.591.',
    siteUrl: '',
    ogImage: '/ogs.png',
    ogImageAlt: 'Nascimento Advocacia · Previdenciário, Trabalhista e Cível',
  },
  whatsappWidget: {
    messages: [
      'Dúvidas sobre aposentadoria, benefício negado ou questões trabalhistas? Fale com o escritório.',
      '24 anos de experiência no Vale do Paraíba.',
    ],
    firstDelay: 12000,
    interval: 60000,
  },
  legalNotice: {
    disclaimer: 'Este site tem caráter meramente informativo e não constitui consultoria jurídica. O conteúdo aqui apresentado não substitui a análise individualizada de cada caso por profissional habilitado.',
    ethics: 'Este escritório atua em conformidade com o Código de Ética e Disciplina da OAB e o Provimento 205/2021, que regulamenta a publicidade advocatícia.',
    copyright: '© 2026 Nascimento Advocacia. Todos os direitos reservados.',
  },
})

export const whatsappUrl = customMessage => {
  const base = customMessage || siteConfig.contact.whatsappMessage
  const origin = siteConfig.conversion?.originInMessage && !base.includes('(Origem:') ? originSuffix() : ''
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(base + origin)}`
}