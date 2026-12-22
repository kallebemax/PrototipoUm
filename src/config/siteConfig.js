import { reactive } from 'vue'
import { originSuffix } from '../composables/useOrigin.js'



export const siteConfig = reactive({
  brand: {
    officeName: 'Benedito R. Dias',
    shortName: 'Benedito R. Dias',
    professionalName: 'Benedito Ribeiro Dias',
    oab: 'OAB/SP 544.279',
    logo: '/LogoPng06.png', 
    initials: 'BD',
    favicon: '/LogoPng06.png', 
    developer: 'Kallebe Max',
  },

  theme: {
    primary: '#92725D',
    primaryDark: '#050E1F',
    secondary: '#4a5562',
    accent: '#C9CED6',
    surface: '#FFFFFF',
    surfaceSoft: '#F2F5F9',
    text: '#1A2433',
  },

  hero: {
    eyebrow: 'Benedito Ribeiro Dias | Advocacia',
    title: 'Precisando proteger os seus direitos?',
    highlight: 'seus direitos',
    subtitle: 'Atuação em Direito do Trabalho, Família, Civil, Penal e Saúde, com ética, transparência e orientação clara. Atendimento em Itanhaém e região da Baixada Santista.',
    video: '/IMG-VIDEOS/Teste.mp4', // CONFIRMAR: trocar pelo vídeo do escritório
    backgroundImage: '/media/BannerOf.png', // CONFIRMAR: trocar pela imagem do novo site
    ctaLabel: 'Fale com o advogado agora',
    highlights: [
      'Trabalho, Família, Civil, Penal e Saúde',
      'Ética, transparência e linguagem clara',
      'Atendimento em Itanhaém e Baixada Santista',
    ],
  },

  contact: {
    phone: '(13) 99753-7893',
    phoneRaw: '5513997537893',
    whatsapp: '5513997537893',
    whatsappMessage: 'Olá, vim pelo site e preciso de orientação jurídica com o Dr. Benedito Ribeiro Dias.',
    email: '', // CONFIRMAR: e-mail do escritório
    // CONFIRMAR: endereço provisório (exemplo na região central de Itanhaém). Trocar pelo real.
    address: 'Avenida Condessa de Vimieiro, 1000, sala 1, Centro, Itanhaém/SP',
    city: 'Itanhaém/SP',
    zipCode: '11740-000', // CONFIRMAR: CEP exato do endereço
    businessHours: '', // CONFIRMAR
    emergencyPhone: '',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Avenida+Condessa+de+Vimieiro+1000+Itanhaem+SP',
    mapZoom: 16,
    latitude: -24.1830, // CONFIRMAR: coordenadas aproximadas do centro de Itanhaém
    longitude: -46.7890,
  },

  booking: {
    url: '',
    modes: ['Presencial', 'Online'],
  },

  // Listas de documentos exibidas no site. "approved: false" = ainda não revisada
  // pelo advogado. Revise e mude para true (com reviewedBy/reviewedAt) para publicar.
  documentChecklists: [
    {
      area: 'Direito do trabalho',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação com foto e CPF',
        'Carteira de trabalho (física ou digital) e contrato de trabalho, se houver',
        'Holerites, extratos do FGTS e termo de rescisão',
        'Conversas, e-mails e demais provas relacionadas ao caso',
      ],
    },
    {
      area: 'Direito de família',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação com foto e CPF',
        'Certidão de casamento, nascimento dos filhos ou declaração de união estável',
        'Comprovantes de renda e de despesas dos filhos, quando o tema for pensão',
        'Documentos de bens (imóveis, veículos, contas), quando o tema for partilha ou inventário',
      ],
    },
    {
      area: 'Direito civil',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação com foto e CPF/CNPJ',
        'Contratos, recibos, notas fiscais e comprovantes de pagamento',
        'Conversas, e-mails e notificações recebidas',
        'Número de processos já em andamento, se houver',
      ],
    },
    {
      area: 'Direito à saúde',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação com foto e CPF',
        'Laudos, receitas e relatório médico com o pedido do tratamento',
        'Contrato ou carteirinha do plano de saúde, se houver',
        'Negativa do plano ou do serviço de saúde, de preferência por escrito, e protocolos de atendimento',
      ],
    },
    {
      area: 'Direito penal',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação de quem está fazendo o contato',
        'Intimações, citações, boletim de ocorrência ou decisões recebidas',
        'Número do processo ou do inquérito, se houver',
        'Nome e contato de familiar ou testemunha, se for útil ao caso',
      ],
    },
    {
      area: 'Consultoria e contratos',
      approved: false,
      reviewedBy: '',
      reviewedAt: '',
      items: [
        'Documento de identificação com foto e CPF/CNPJ',
        'Contratos, editais, notificações e demais documentos relacionados ao caso',
        'Número de processos já em andamento, se houver',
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

  professionalProfiles: [
    {
      slug: 'benedito-ribeiro-dias',
      registration: 'OAB/SP 544.279',
      education: [
        'Graduado em Direito pela ESAMC Santos',
      ],
      areas: [
        'Direito do trabalho',
        'Direito de família',
        'Direito civil',
        'Direito penal',
        'Direito à saúde',
      ],
      biography: 'Benedito Ribeiro Dias é advogado, com mais de 18 anos de experiência em gestão empresarial, contratos, licitações, negociação estratégica e consultoria corporativa. Atua com ética e transparência, buscando soluções seguras e responsáveis, com orientação prática para proteger direitos e prevenir conflitos.',
      email: '', // CONFIRMAR
      whatsapp: '',
    },
  ],

  social: {
    instagram: '', // CONFIRMAR: @ do Instagram do escritório
  },

  linkBio: {
    title: 'Benedito Ribeiro Dias Advocacia',
    eyebrow: 'Trabalho · Família · Civil · Penal · Saúde',
    description: 'Ética, transparência e orientação jurídica clara em Itanhaém e na Baixada Santista.',
    coverImage: '',
    coverAlt: '',
    teamTitle: 'Fale com o advogado',
    whatsappMessage: 'Olá! Vim pelo link da bio e preciso de orientação jurídica com o Dr. Benedito Ribeiro Dias.',
    // Mostra no máximo 3 pessoas de team. Para ocultar uma, use linkBio: false nela.
    quickLinks: [
      {
        label: 'Conheça o escritório',
        description: 'Direito do Trabalho, Família, Civil, Penal e Saúde.',
        href: '#inicio',
        icon: 'mdi-web',
      },
      {
        label: 'Entre em contato',
        description: 'Atendimento em Itanhaém, Baixada Santista/SP.',
        href: '#contato',
        icon: 'mdi-message-text-outline',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // PRODUTOS E SERVIÇOS DIGITAIS
  // enabled: false  → nada aparece no site nem no link na bio.
  // enabled: true   → cada item vira um banner horizontal com título e botão.
  // Imagens: coloque em /public e informe o caminho (ex.: '/media/mapa.jpg').
  // Proporção recomendada da arte: 1200 x 480 px (horizontal).
  // O escritório não vende cursos ou materiais: seção desligada.
  // ─────────────────────────────────────────────────────────────────────────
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

  // ─────────────────────────────────────────────────────────────────────────
  // QUESTIONÁRIO DE AJUDA (página /ajuda)
  // enabled: false  → a página e os botões deixam de existir.
  // type da pergunta: 'single' | 'multiple' | 'text' | 'textarea' | 'phone'
  // showIf mostra a pergunta só se a resposta anterior combinar (usa "value").
  // Em options, { label, value, whatsapp }: com whatsapp preenchido, quem escolhe
  // aquela opção é encaminhado para esse número.
  // ─────────────────────────────────────────────────────────────────────────
  quiz: {
    enabled: true,
    showOnSite: true,
    showOnLinkBio: true,
    buttonLabel: 'Responder questionário',
    buttonDescription: 'Leva cerca de 3 minutos e agiliza seu atendimento',
    pageTitle: 'Vamos entender o seu caso',
    pageIntro: 'Responda algumas perguntas rápidas sobre a sua situação. No final, enviamos tudo organizado para o WhatsApp do escritório, para que o atendimento comece mais rápido.',
    estimatedTime: '3 minutos',
    privacyNote: 'Se tiver o número do processo, pode informar. Não envie senhas, códigos SMS nem fotos de documentos. Nada é salvo em servidor: você só envia o que quiser.',
    whatsapp: '', // vazio: usa contact.whatsapp
    requireConsent: true,
    consentText: 'Concordo em compartilhar estas informações com o escritório pelo WhatsApp para receber orientação.',
    messageIntro: 'Olá! Respondi o questionário do site do escritório Benedito Ribeiro Dias Advocacia. Seguem minhas respostas:',
    finishTitle: 'Tudo pronto!',
    finishText: 'Confira o resumo e toque no botão para enviar suas respostas pelo WhatsApp.',
    finishButton: 'Enviar respostas pelo WhatsApp',
    questions: [
      {
        id: 'nome',
        label: 'Nome de quem está falando',
        title: 'Como podemos te chamar?',
        help: 'Usamos seu nome apenas para começar a conversa de forma mais pessoal.',
        type: 'text',
        placeholder: 'Seu nome',
        required: true,
        icon: 'mdi-account-outline',
      },
      {
        id: 'quem',
        label: 'Perfil de quem pede ajuda',
        title: 'Quem está pedindo ajuda?',
        help: 'Isso nos ajuda a direcionar o atendimento da melhor forma.',
        type: 'single',
        required: true,
        icon: 'mdi-account-group-outline',
        options: [
          { label: 'Eu mesmo(a)', value: 'pf' },
          { label: 'Trabalhador(a) ou ex-empregado(a)', value: 'trabalhador' },
          { label: 'Empresa ou empreendedor', value: 'empresa' },
          { label: 'Familiar ou outra pessoa em nome de alguém', value: 'familiar' },
        ],
      },
      {
        id: 'area',
        label: 'Assunto',
        title: 'Sobre qual assunto você precisa de ajuda?',
        help: 'Escolha o que mais se aproxima. Se não tiver certeza, marque a última opção: o advogado ajuda a identificar.',
        type: 'single',
        required: true,
        icon: 'mdi-scale-balance',
        options: [
          { label: 'Direito do trabalho (demissão, verbas, direitos do empregado)', value: 'trabalho' },
          { label: 'Direito de família (divórcio, pensão, guarda, inventário)', value: 'familia' },
          { label: 'Direito civil (contratos, cobranças, indenizações)', value: 'civil' },
          { label: 'Direito penal (inquérito, processo criminal, prisão)', value: 'penal' },
          { label: 'Direito à saúde (plano de saúde, medicamentos, tratamentos)', value: 'saude' },
          { label: 'Avaliação jurídica / outro assunto / não sei', value: 'outro' },
        ],
      },
      // ── Perguntas que só aparecem conforme a resposta anterior (showIf) ──
      {
        id: 'trabalho_situacao',
        label: 'Situação no emprego',
        title: 'Você ainda trabalha nessa empresa?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-briefcase-outline',
        showIf: { question: 'area', is: ['trabalho'] },
        options: [
          'Sim, ainda trabalho',
          'Fui demitido(a)',
          'Pedi demissão',
          'Sou empregador / empresa',
        ],
      },
      {
        id: 'trabalho_tipo',
        label: 'Problema trabalhista',
        title: 'O que aconteceu?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-alert-circle-outline',
        showIf: { question: 'area', is: ['trabalho'] },
        options: [
          'Não recebi verbas rescisórias ou valores devidos',
          'Horas extras ou adicionais não pagos',
          'Trabalhei sem carteira assinada',
          'Assédio ou situação grave no trabalho',
          'Acidente ou doença ligados ao trabalho',
          'Preciso de orientação como empresa',
          'Outro / não sei',
        ],
      },
      {
        id: 'trabalho_carteira',
        label: 'Carteira assinada',
        title: 'Você tinha carteira assinada?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-card-account-details-outline',
        showIf: { question: 'area', is: ['trabalho'] },
        options: [
          'Sim',
          'Não',
          'Só em parte do período',
          'Não se aplica',
        ],
      },
      {
        id: 'familia_tipo',
        label: 'Assunto de família',
        title: 'O que você precisa resolver?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-account-heart-outline',
        showIf: { question: 'area', is: ['familia'] },
        options: [
          'Divórcio ou fim de união estável',
          'Pensão alimentícia (pedir, revisar ou exonerar)',
          'Guarda e convivência com os filhos',
          'Inventário e partilha de bens',
          'Reconhecimento de paternidade',
          'Outro / não sei',
        ],
      },
      {
        id: 'familia_filhos',
        label: 'Filhos menores',
        title: 'Há filhos menores envolvidos?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-human-male-child',
        showIf: { question: 'area', is: ['familia'] },
        options: [
          'Sim',
          'Não',
        ],
      },
      {
        id: 'familia_acordo',
        label: 'Acordo entre as partes',
        title: 'Existe acordo entre as partes?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-handshake-outline',
        showIf: { question: 'area', is: ['familia'] },
        options: [
          'Sim, estamos de acordo',
          'Não, há conflito',
          'Em parte',
          'Não sei',
        ],
      },
      {
        id: 'civil_tipo',
        label: 'Assunto civil',
        title: 'O que você precisa resolver?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-file-document-edit-outline',
        showIf: { question: 'area', is: ['civil'] },
        options: [
          'Analisar ou revisar um contrato',
          'Cobrança indevida ou dívida',
          'Indenização por danos',
          'Problema com produto ou serviço (consumo)',
          'Imóvel, locação ou vizinhança',
          'Outro / não sei',
        ],
      },
      {
        id: 'civil_papeis',
        label: 'Documentos do caso',
        title: 'Você tem contrato ou comprovantes por escrito?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-file-check-outline',
        showIf: { question: 'area', is: ['civil'] },
        options: [
          'Sim, tenho tudo',
          'Tenho alguns documentos',
          'Não tenho documentos',
        ],
      },
      {
        id: 'civil_posicao',
        label: 'Posição no caso',
        title: 'Você é quem cobra ou quem está sendo cobrado(a)?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-swap-horizontal',
        showIf: { question: 'area', is: ['civil'] },
        options: [
          'Estou sendo cobrado(a) ou processado(a)',
          'Quero cobrar ou reclamar algo',
          'Quero apenas orientação preventiva',
        ],
      },
      {
        id: 'penal_papel',
        label: 'Quem é o envolvido',
        title: 'Quem é a pessoa envolvida no caso?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-account-alert-outline',
        showIf: { question: 'area', is: ['penal'] },
        options: [
          'Eu mesmo(a)',
          'Um familiar',
          'Um amigo ou outra pessoa',
        ],
      },
      {
        id: 'penal_fase',
        label: 'Fase do caso',
        title: 'Em que fase está o caso?',
        help: 'Se não souber, marque “Não sei”. O advogado confere.',
        type: 'single',
        required: true,
        icon: 'mdi-gavel',
        showIf: { question: 'area', is: ['penal'] },
        options: [
          'Investigação / inquérito',
          'Processo em andamento',
          'Já houve sentença',
          'Ainda não há investigação, preciso de orientação',
          'Não sei',
        ],
      },
      {
        id: 'penal_preso',
        label: 'Situação de prisão',
        title: 'A pessoa está presa neste momento?',
        help: 'Isso nos ajuda a priorizar o atendimento.',
        type: 'single',
        required: true,
        icon: 'mdi-lock-alert-outline',
        showIf: { question: 'area', is: ['penal'] },
        options: [
          'Sim',
          'Não',
          'Não sei',
        ],
      },
      {
        id: 'saude_tipo',
        label: 'Assunto de saúde',
        title: 'O que aconteceu?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-hospital-box-outline',
        showIf: { question: 'area', is: ['saude'] },
        options: [
          'Plano de saúde negou procedimento, exame ou cirurgia',
          'Plano de saúde negou medicamento ou tratamento',
          'Reajuste ou cancelamento do plano',
          'Preciso de medicamento ou tratamento pelo SUS',
          'Demora em consulta, exame ou cirurgia',
          'Outro / não sei',
        ],
      },
      {
        id: 'saude_relatorio',
        label: 'Relatório médico',
        title: 'Você tem relatório médico indicando o tratamento?',
        help: 'Escolha a opção que mais se aproxima.',
        type: 'single',
        required: true,
        icon: 'mdi-file-document-outline',
        showIf: { question: 'area', is: ['saude'] },
        options: [
          'Sim',
          'Não, ainda não',
          'Não sei',
        ],
      },
      {
        id: 'saude_urgente',
        label: 'Urgência médica',
        title: 'Há risco à saúde se o tratamento demorar?',
        help: 'Isso ajuda a equipe a priorizar casos urgentes.',
        type: 'single',
        required: true,
        icon: 'mdi-heart-pulse',
        showIf: { question: 'area', is: ['saude'] },
        options: [
          'Sim, é urgente',
          'Não é urgente',
          'Não sei',
        ],
      },
      {
        id: 'processo',
        label: 'Número do processo',
        title: 'Você tem o número de algum processo relacionado?',
        help: 'Opcional. Se tiver, ajuda a localizar o andamento. Se não tiver, tudo bem.',
        type: 'text',
        placeholder: 'Número do processo (opcional)',
        required: false,
        icon: 'mdi-file-document-outline',
      },
      {
        id: 'urgencia',
        label: 'Audiência, prazo ou urgência',
        title: 'Há audiência, prazo ou urgência próxima?',
        help: 'Isso ajuda a equipe a priorizar casos com data marcada ou urgência médica.',
        type: 'single',
        required: true,
        icon: 'mdi-alarm',
        options: [
          { label: 'Sim, nos próximos dias', value: 'dias' },
          { label: 'Sim, nas próximas semanas', value: 'semanas' },
          { label: 'Não que eu saiba', value: 'nao' },
          { label: 'Não sei', value: 'nsei' },
        ],
      },
      {
        id: 'data_prazo',
        label: 'Data da audiência ou do prazo',
        title: 'Você sabe a data?',
        help: 'Se tiver a data, informe. Se não souber, pode deixar em branco.',
        type: 'text',
        placeholder: 'Ex.: 25/12 ou “em 10 dias”',
        required: false,
        icon: 'mdi-calendar-alert',
        showIf: { question: 'urgencia', is: ['dias', 'semanas'] },
      },
      {
        id: 'atendimento',
        label: 'Formato preferido',
        title: 'Como prefere ser atendido?',
        help: 'O escritório atende em Itanhaém e também de forma online.',
        type: 'single',
        required: true,
        icon: 'mdi-video-outline',
        options: [
          'Online (WhatsApp ou vídeo)',
          'Presencial em Itanhaém',
          'Tanto faz',
        ],
      },
      {
        id: 'relato',
        label: 'Resumo do caso',
        title: 'Quer contar em poucas palavras a situação?',
        help: 'Opcional. Um resumo curto já ajuda muito. Os detalhes ficam para a conversa.',
        type: 'textarea',
        placeholder: 'Ex.: Meu plano de saúde negou uma cirurgia indicada pelo meu médico...',
        required: false,
        icon: 'mdi-text-box-outline',
      },
      {
        id: 'telefone',
        label: 'Telefone para retorno',
        title: 'Qual o melhor telefone para retorno?',
        help: 'Com DDD. Usamos somente para responder a este contato.',
        type: 'phone',
        placeholder: '(00) 00000-0000',
        required: true,
        icon: 'mdi-phone-outline',
      },
      {
        id: 'horario',
        label: 'Melhor horário para contato',
        title: 'Qual o melhor horário para falarmos com você?',
        help: 'Assim a equipe retorna quando for mais conveniente para você.',
        type: 'single',
        required: true,
        icon: 'mdi-clock-outline',
        options: [
          'Manhã (8h às 12h)',
          'Tarde (12h às 18h)',
          'Noite (18h às 21h)',
          'Tanto faz',
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // PRIVACIDADE (LGPD) E COOKIES
  // analytics.enabled: true + ga4Id/metaPixelId → aparece o aviso de cookies.
  // ─────────────────────────────────────────────────────────────────────────
  privacy: {
    enabled: true,
    lastUpdate: '01/12/2026',
    controllerName: 'Benedito Ribeiro Dias Advocacia', // CONFIRMAR: razão social completa
    document: 'OAB/SP 544.279', // CONFIRMAR: incluir CNPJ, se houver
    contactEmail: '', // vazio: usa contact.email
    retentionNote: 'Mantemos as informações pelo tempo necessário para o atendimento solicitado e para cumprir obrigações legais e profissionais.',
  },

  analytics: {
    enabled: false, // ligue quando houver ID próprio do cliente
    ga4Id: '', // CONFIRMAR: ID do GA4 (G-XXXXXXXXXX)
    metaPixelId: '',
    bannerTitle: 'Sua privacidade',
    bannerText: 'Usamos cookies de medição para entender como o site é usado e melhorar o atendimento. Eles só são ativados se você aceitar.',
  },

  // ─────────────────────────────────────────────────────────────────────────
  // ARTIGOS (blog) → /blog e /blog/<slug>
  // CONFIRMAR: o advogado deve revisar o artigo abaixo antes de publicar.
  // ─────────────────────────────────────────────────────────────────────────
  blog: {
    enabled: true,
    title: 'Artigos',
    eyebrow: 'Informação jurídica',
    description: 'Conteúdos informativos sobre Direito do Trabalho, Família, Civil, Penal e Saúde.',
    showOnHome: true,
    disclaimer: 'Conteúdo informativo, de caráter geral. Não substitui a análise do caso por advogado(a).',
    posts: [
      {
        slug: 'plano-de-saude-negou-procedimento-o-que-fazer',
        title: 'Plano de saúde negou um procedimento? Primeiros passos',
        excerpt: 'Guarde a negativa, peça o relatório médico e saiba o que reunir antes de procurar orientação jurídica.',
        date: '2026-12-01',
        category: 'Direito à saúde',
        area: 'direito-a-saude',
        readingTime: '2 min',
        image: '',
        body: [
          { type: 'p', text: 'Receber a negativa de um exame, cirurgia ou medicamento indicado pelo médico gera insegurança. Alguns cuidados iniciais ajudam a organizar o caso.' },
          { type: 'h2', text: 'O que fazer logo após a negativa' },
          { type: 'ul', items: [
            'Peça a negativa por escrito e anote o número de protocolo de todos os atendimentos;',
            'Solicite ao médico um relatório detalhado, explicando a indicação do tratamento e a urgência;',
            'Guarde o contrato ou a carteirinha do plano, além de conversas, e-mails e mensagens trocadas com a operadora;',
            'Reúna laudos, exames e receitas que comprovem a necessidade do tratamento.',
          ] },
          { type: 'h2', text: 'Quando procurar orientação' },
          { type: 'ul', items: [
            'Quando houver urgência ou risco à saúde, procure orientação o quanto antes;',
            'Se o tratamento for negado de forma repetida ou sem justificativa clara, uma análise individual indica as alternativas possíveis.',
          ] },
          { type: 'p', text: 'Cada caso tem particularidades. Uma análise individual indica o que pode ser feito, sem garantia de resultado.' },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // CONVERSÃO (origem UTM na mensagem + botão fixo de WhatsApp por seção)
  // ─────────────────────────────────────────────────────────────────────────
  conversion: {
    originInMessage: true,
    floatingWhatsapp: {
      enabled: true,
    },
    sectionMessages: {
      areas: 'Olá! Estava vendo as áreas de atuação no site do Dr. Benedito Ribeiro Dias e gostaria de orientação.',
      produtos: 'Olá! Vim pelo site do Dr. Benedito Ribeiro Dias e gostaria de saber mais.',
      equipe: 'Olá! Conheci o escritório pelo site e gostaria de falar com o advogado.',
      artigos: 'Olá! Li os artigos do site e tenho uma dúvida sobre o meu caso.',
      avaliacoes: 'Olá! Vi as avaliações do escritório e gostaria de atendimento.',
      contato: 'Olá! Vim pela seção de contato do site e preciso de orientação jurídica.',
    },
  },

  // As notas e avaliações são obtidas pelo servidor; nunca preencha notas fictícias.
  // ATENÇÃO: desligado de propósito. O servidor de avaliações usa o perfil do Google
  // configurado no ambiente; só ligue depois de conectar o perfil do novo cliente,
  // para não exibir avaliações de outro escritório.
  googleReviews: {
    enabled: false,
    showOnLinkBio: false,
    endpoint: '/api/google-reviews',
    title: 'Avaliações no Google',
    description: 'Veja o que os clientes dizem sobre o atendimento do escritório.',
    profileUrl: 'https://www.google.com/maps/search/?api=1&query=Benedito+Ribeiro+Dias+Advocacia+Itanhaem',
    writeReviewUrl: '', // CONFIRMAR: link "escrever avaliação" do perfil do Google do escritório
  },

  about: {
    title: 'Direito acessível, claro e próximo das pessoas',
    photo: '/media/teste.jpg', // CONFIRMAR: trocar pela foto do escritório/advogado
    photoAlt: 'Benedito Ribeiro Dias Advocacia',
    text: 'Sou Benedito Ribeiro Dias, advogado com mais de 18 anos de experiência em gestão empresarial, contratos, licitações, negociação estratégica e consultoria corporativa. Minha trajetória em empresas de construção civil, segurança patrimonial, facilities e prestação de serviços me deu uma visão prática das relações entre empresas, trabalhadores e administração pública. Sou graduado em Direito pela ESAMC Santos, onde fui representante de turma por nove semestres consecutivos. Acredito que o Direito deve ser acessível, claro e próximo das pessoas, por isso transformo conhecimento jurídico em orientação prática, contribuindo para a proteção de direitos, a prevenção de conflitos e a tomada de decisões.',
    subtitle: 'Trabalho, Família, Civil, Penal e Saúde com ética, transparência e soluções seguras.',
    cards: [
      {
        icon: 'fa-solid fa-handshake-angle',
        title: 'Ética e transparência',
        desc: 'Respeito e clareza em cada etapa do atendimento.',
      },
      {
        icon: 'fa-solid fa-gavel',
        title: 'Soluções seguras',
        desc: 'Orientação responsável para proteger seus direitos e prevenir conflitos.',
      },
      {
        icon: 'fa-solid fa-briefcase',
        title: 'Experiência prática',
        desc: 'Mais de 18 anos em contratos, negociação e consultoria.',
      },
      {
        icon: 'fa-solid fa-location-dot',
        title: 'Itanhaém e região',
        desc: 'Atendimento em Itanhaém, na Baixada Santista/SP.',
      },
    ],
  },

  practiceAreas: [
    {
      slug: 'direito-do-trabalho',
      page: true,
      title: 'Direito do trabalho',
      description: 'Orientação para trabalhadores e empresas em questões trabalhistas, com clareza sobre direitos e deveres.',
      icon: 'fa-solid fa-briefcase',
      pageTitle: 'Advogado trabalhista em Itanhaém: direitos do trabalhador e orientação para empresas',
      intro: 'As relações de trabalho envolvem regras e prazos importantes. O escritório analisa a sua situação, explica os direitos envolvidos e orienta os próximos passos com clareza.',
      topics: [
        'Orientação em demissões e verbas rescisórias',
        'Horas extras, adicionais e verbas não pagas',
        'Reconhecimento de vínculo de emprego',
        'Orientação preventiva para empresas',
      ],
      faq: [
        {
          question: 'O escritório atende trabalhadores e empresas?',
          answer: 'Sim. A análise considera o lado de quem procura o escritório, com orientação adequada a cada situação.',
        },
        {
          question: 'Existe prazo para reclamar direitos trabalhistas?',
          answer: 'Sim, existem prazos previstos em lei. Por isso, quanto antes a situação for analisada, melhor. Cada caso exige avaliação individual.',
        },
      ],
    },
    {
      slug: 'direito-de-familia',
      page: true,
      title: 'Direito de família',
      description: 'Atuação cuidadosa em divórcio, pensão, guarda e inventário, com escuta atenta e linguagem clara.',
      icon: 'fa-solid fa-people-roof',
      pageTitle: 'Advogado de família em Itanhaém: divórcio, pensão, guarda e inventário',
      intro: 'Questões de família são sensíveis e exigem cuidado. O escritório ouve o caso com atenção e busca soluções seguras, priorizando o diálogo sempre que possível.',
      topics: [
        'Divórcio e dissolução de união estável',
        'Pensão alimentícia',
        'Guarda e convivência',
        'Inventário e partilha de bens',
      ],
      faq: [
        {
          question: 'É possível resolver questões de família sem processo longo?',
          answer: 'Em muitos casos, sim, quando há acordo entre as partes. O advogado analisa qual caminho é adequado a cada situação.',
        },
        {
          question: 'O escritório garante o resultado?',
          answer: 'Não. Nenhum advogado pode garantir resultado. A decisão final cabe às partes, em caso de acordo, ou ao juízo.',
        },
      ],
    },
    {
      slug: 'direito-civil',
      page: true,
      title: 'Direito civil',
      description: 'Contratos, cobranças, indenizações e demais questões do dia a dia, com orientação prática e segura.',
      icon: 'fa-solid fa-file-contract',
      pageTitle: 'Advogado cível em Itanhaém: contratos, cobranças e indenizações',
      intro: 'Contratos e relações do dia a dia podem gerar dúvidas e conflitos. O escritório analisa a situação, orienta com clareza e atua para prevenir ou resolver o problema.',
      topics: [
        'Análise e revisão de contratos',
        'Cobranças e dívidas',
        'Indenizações',
        'Questões de consumo, imóveis e locação',
      ],
      faq: [
        {
          question: 'Vale a pena revisar um contrato antes de assinar?',
          answer: 'Sim. A análise prévia ajuda a identificar cláusulas que podem trazer riscos e evita conflitos futuros.',
        },
        {
          question: 'Quais documentos devo levar?',
          answer: 'Em geral, o contrato, comprovantes de pagamento, conversas e notificações recebidas. A equipe orienta conforme o caso.',
        },
      ],
    },
    {
      slug: 'direito-penal',
      page: true,
      title: 'Direito penal',
      description: 'Defesa técnica em inquérito e processo criminal, com escuta atenta e acompanhamento em cada etapa.',
      icon: 'fa-solid fa-scale-balanced',
      pageTitle: 'Advogado criminalista em Itanhaém: defesa em inquérito e processo penal',
      intro: 'Quando alguém é investigado ou acusado, orientação rápida e defesa técnica fazem diferença. O escritório ouve o caso com atenção e acompanha cada etapa.',
      topics: [
        'Orientação em inquérito policial',
        'Defesa em processo criminal',
        'Acompanhamento de audiências e prazos',
        'Orientação a familiares de pessoas investigadas ou presas',
      ],
      faq: [
        {
          question: 'Quando devo procurar um advogado criminalista?',
          answer: 'O quanto antes: ao receber uma intimação, ser chamado em uma delegacia ou saber de uma investigação. Quanto mais cedo, mais opções de defesa.',
        },
        {
          question: 'O escritório garante o resultado do processo?',
          answer: 'Não. O escritório atua com defesa técnica e transparência, mas o resultado depende das provas e da decisão da Justiça.',
        },
      ],
    },
    {
      slug: 'direito-a-saude',
      page: true,
      title: 'Direito à saúde',
      description: 'Orientação em negativas de planos de saúde e no acesso a medicamentos e tratamentos.',
      icon: 'fa-solid fa-heart-pulse',
      pageTitle: 'Advogado de saúde em Itanhaém: planos de saúde, medicamentos e tratamentos',
      intro: 'Quando um tratamento é negado ou demora, cada dia importa. O escritório analisa a documentação médica e orienta sobre as alternativas disponíveis.',
      topics: [
        'Negativa de procedimentos, exames e cirurgias por planos de saúde',
        'Acesso a medicamentos e tratamentos',
        'Reajuste e cancelamento de planos',
        'Orientação sobre atendimento pelo SUS',
      ],
      faq: [
        {
          question: 'O que devo guardar quando o plano nega um tratamento?',
          answer: 'A negativa (de preferência por escrito), protocolos, relatório médico, exames e o contrato ou carteirinha do plano.',
        },
        {
          question: 'O escritório garante a autorização do tratamento?',
          answer: 'Não. Nenhum advogado pode garantir resultado. O escritório analisa o caso e atua com defesa técnica; a decisão cabe ao juízo ou ao órgão responsável.',
        },
      ],
    },
    {
      slug: 'consultoria-juridica',
      page: true,
      title: 'Consultoria e contratos',
      description: 'Consultoria em contratos, licitações e negociação estratégica, com visão prática de gestão empresarial.',
      icon: 'fa-solid fa-lightbulb',
      pageTitle: 'Consultoria jurídica e contratos em Itanhaém e Baixada Santista',
      intro: 'Com mais de 18 anos de experiência em gestão, contratos e licitações, o escritório orienta pessoas e empresas a decidir com segurança e prevenir conflitos.',
      topics: [
        'Avaliação jurídica inicial',
        'Consultoria em contratos e negociação',
        'Orientação em licitações',
        'Consultoria preventiva para empresas',
      ],
      faq: [
        {
          question: 'Para quem serve a consultoria?',
          answer: 'Para pessoas e empresas que querem entender seus direitos, analisar um contrato ou definir a melhor estratégia antes de agir.',
        },
        {
          question: 'A primeira avaliação é gratuita?',
          answer: 'Confirme as condições atuais pelo WhatsApp.', // CONFIRMAR
        },
      ],
    },
    {
      slug: 'escritorio-itanhaem',
      page: false,
      title: 'Escritório em Itanhaém',
      description: 'Atendimento presencial na Avenida Condessa de Vimieiro, 1000, sala 1, Centro, Itanhaém/SP.', // CONFIRMAR: endereço provisório
      icon: 'fa-solid fa-building',
    },
  ],

  serviceJourney: [
    {
      icon: 'mdi-message-text-outline',
      title: 'Primeiro contato',
      text: 'Fale com o escritório pelo WhatsApp ou responda ao questionário do site e conte a sua situação.',
    },
    {
      icon: 'mdi-account-search-outline',
      title: 'Análise do caso',
      text: 'O advogado analisa documentos e prazos para entender a situação e as possibilidades de atuação.',
    },
    {
      icon: 'mdi-file-sign',
      title: 'Orientação e atuação',
      text: 'Você recebe orientação clara sobre os próximos passos e o escritório atua nos pedidos e defesas necessários.',
    },
  ],

  faq: [
    {
      question: 'Quais serviços o escritório oferece?',
      answer: 'O escritório atua em Direito do Trabalho, Família, Civil, Penal e Saúde, além de consultoria em contratos e negociação.',
    },
    {
      question: 'Onde fica o escritório?',
      answer: 'Avenida Condessa de Vimieiro, 1000, sala 1, Centro, Itanhaém/SP, na Baixada Santista.', // CONFIRMAR: endereço provisório
    },
    {
      question: 'O escritório atende online?',
      answer: 'Sim, o atendimento pode começar pelo WhatsApp, e o escritório também atende presencialmente em Itanhaém.', // CONFIRMAR: abrangência do atendimento online
    },
    {
      question: 'O plano de saúde negou um tratamento. O que devo fazer?',
      answer: 'Guarde a negativa, os protocolos e o relatório médico, e procure orientação o quanto antes, principalmente se houver urgência.',
    },
    {
      question: 'O escritório atua em questões de divórcio e pensão?',
      answer: 'Sim. O escritório atua em Direito de Família, incluindo divórcio, pensão alimentícia, guarda e inventário. Cada caso exige análise individual.',
    },
    {
      question: 'O escritório atua em processos criminais?',
      answer: 'Sim. O escritório atua em Direito Penal, com orientação em inquérito e defesa em processo criminal. Cada caso exige análise individual.',
    },
    {
      question: 'O escritório atende trabalhadores e empresas?',
      answer: 'Sim. Na área trabalhista, o escritório orienta tanto trabalhadores quanto empresas, conforme a situação.',
    },
    {
      question: 'Quais documentos devo reunir para a primeira conversa?',
      answer: 'Documento de identificação, um resumo da situação com datas importantes e qualquer documento que você já tenha sobre o assunto. A equipe orienta o restante.',
    },
    {
      question: 'Um familiar pode procurar o escritório em meu nome?',
      answer: 'Sim, o atendimento pode ser iniciado por um familiar. A atuação formal no caso exige procuração da própria pessoa, e a equipe orienta como providenciá-la.',
    },
    {
      question: 'O escritório garante o resultado?',
      answer: 'Não. Nenhum advogado pode garantir resultado. O escritório analisa o caso, orienta com transparência e atua com defesa técnica; a decisão cabe ao juízo ou ao órgão responsável.',
    },
    {
      question: 'Minhas respostas do questionário ficam guardadas no site?',
      answer: 'Não. As respostas são montadas no seu aparelho e enviadas pelo WhatsApp somente quando você toca no botão de envio. Detalhes estão na Política de Privacidade.',
    },
  ],

  team: [
    {
      name: 'Benedito Ribeiro Dias',
      role: 'Advogado | OAB/SP 544.279',
      description: 'Advogado com mais de 18 anos de experiência em gestão empresarial, contratos, licitações e consultoria. Graduado em Direito pela ESAMC Santos, atua com ética, transparência e foco em soluções seguras.',
      photo: '/IMGADV/5.jpg', // CONFIRMAR: trocar pela foto do Dr. Benedito
      instagram: '', // CONFIRMAR
      linkedin: '',
    },

   
  ],

  // Adicione apenas depoimentos reais e autorizados.
  testimonials: [],

  seo: {
    title: 'Benedito Ribeiro Dias Advocacia | Trabalho, Família, Civil, Penal e Saúde em Itanhaém',
    description: 'Advogado em Itanhaém, Baixada Santista. Direito do Trabalho, Família, Civil, Penal e Saúde, com ética, transparência e orientação clara. OAB/SP 544.279.',
    // Endereço público do site (https://www.seudominio.com.br), sem barra no final.
    // Necessário para a imagem de compartilhamento, canonical e sitemap.xml.
    siteUrl: '', // CONFIRMAR: domínio do novo cliente
    ogImage: '/og-image.jpg', // CONFIRMAR: trocar pela imagem de compartilhamento do novo cliente
    ogImageAlt: 'Benedito Ribeiro Dias Advocacia · Trabalho, Família, Civil, Penal e Saúde',
  },

  whatsappWidget: {
    messages: [
      'Dúvidas sobre trabalho, família, contratos, processo criminal ou plano de saúde? Fale com o Dr. Benedito.',
      'Ética, transparência e orientação jurídica clara em Itanhaém e região.',
    ],
    firstDelay: 12_000,
    interval: 60_000,
  },
})

export const whatsappUrl = customMessage => {
  const base = customMessage || siteConfig.contact.whatsappMessage
  const origin = siteConfig.conversion?.originInMessage && !base.includes('(Origem:') ? originSuffix() : ''
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(base + origin)}`
}