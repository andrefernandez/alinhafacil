/**
 * ============================================================================
 * ALINHA FACE — CONTEÚDO CENTRALIZADO DO SITE
 * ============================================================================
 * Todos os textos, contatos, métricas, procedimentos, planos, depoimentos e
 * links estão reunidos neste arquivo para facilitar a troca posterior pelos
 * dados definitivos.
 *
 * Dados já preservados de https://alinhaface.com.br/:
 *  - Marca: Alinha Face
 *  - WhatsApp: +55 (11) 99016-7084
 *  - Instagram: @alinhaface
 *  - Procedimentos principais, formas de pagamento e depoimentos reais.
 *
 * Campos marcados com "(editar)" são referências estruturais baseadas em
 * https://pro-bs.med.br/index.html para substituição posterior.
 * ============================================================================
 */

export type ProcedureCategory = 'Todos' | 'Ortognática' | 'ATM' | 'Sisos' | 'Diagnóstico';

export interface ProcedureItem {
  id: string;
  title: string;
  category: Exclude<ProcedureCategory, 'Todos'>;
  subtitle: string;
  code: string;
  image: string;
  imageAlt: string;
  summary: string;
  whatIs: string;
  objective: string;
  highlights: string[];
  duration: string;
  recovery: string;
}

export interface DifferentialItem {
  number: string;
  title: string;
  description: string;
}

export interface PaymentOption {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  ctaLabel: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  procedure: string;
  year: string;
}

export interface JourneyStep {
  code: string;
  title: string;
  description: string;
  deliverable: string;
  meta: string;
}

export const SITE_CONTENT = {
  brand: {
    first: 'Alinha',
    second: 'Face',
    tagline: 'Especialistas em ATM, Cirurgia Ortognática e Siso.',
    whatsappNumber: '5511990167084',
    whatsappDisplay: '+55 (11) 99016-7084',
    whatsappUrl:
      'https://wa.me/5511990167084?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Alinha%20Face%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.',
    instagramUrl: 'https://www.instagram.com/alinhaface/',
    instagramHandle: '@alinhaface',
    // Campos institucionais de referência (trocar pelos dados reais da clínica)
    emailPrimary: 'contato@alinhaface.com.br',
    emailSecondary: 'atendimento@alinhaface.com.br',
    addressLine1: 'Av. Paulista, 0000, Conjunto 000 (editar)',
    addressLine2: 'São Paulo – SP',
    hours: 'Segunda a sexta, das 9h às 18h',
    legalLine: '© 2026 Alinha Face · Cirurgia e Traumatologia Bucomaxilofacial · Brasil',
    croNote: 'CRO-SP / Equipe Bucomaxilofacial (editar registro)',
  },

  nav: [
    { id: 'hero', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'procedimentos', label: 'Procedimentos' },
    { id: 'diferenciais', label: 'Diferenciais' },
    { id: 'contato', label: 'Contato' },
  ],

  hero: {
    badge: 'Bucomaxilofacial · Planejamento Digital 3D',
    headlineBefore: 'Especialistas em ATM,',
    headlineItalic: 'Ortognática',
    headlineAfter: 'e Siso.',
    lead: 'Unimos diagnóstico preciso, tecnologia e experiência para aliviar dores, restaurar a função da mordida e promover harmonia facial com segurança e previsibilidade.',
    primaryCta: 'Iniciar avaliação gratuita',
    secondaryCta: 'Ver procedimentos',
    heroImage: 'art/art-hero.jpg',
    heroImageAlt: 'Ilustração isométrica minimalista de harmonia craniofacial e alinhamento 3D',
    trustBadges: [
      {
        code: 'CONVÊNIOS',
        label: 'Mais de 20 planos aceitos',
        sub: 'Consulte cobertura cirúrgica',
      },
      {
        code: 'FACILIDADE',
        label: 'Parcelamento em até 48x',
        sub: 'Pacotes no boleto ou cartão',
      },
    ],
    narrativeSteps: [
      { code: '01', label: 'Diagnóstico preciso' },
      { code: '02', label: 'Planejamento virtual 3D' },
      { code: '03', label: 'Cirurgia previsível' },
    ],
  },

  marquee: [
    'Cirurgia Ortognática',
    'Tratamento de ATM',
    'Extração de Sisos',
    'Planejamento Virtual 3D',
    'Bucomaxilofacial',
    'Artroscopia da ATM',
    'Apneia Obstrutiva do Sono',
    'Harmonia Facial',
  ],

  about: {
    eyebrow: 'Quem somos',
    statementMain:
      'A Alinha Face acredita que a cirurgia bucomaxilofacial deve unir rigor técnico, tecnologia de planejamento e acolhimento humano em cada etapa.',
    statementMuted:
      'Por isso diagnosticamos com precisão, planejamos em ambiente digital 3D e conduzimos cada tratamento com segurança e previsibilidade.',
    metrics: [
      {
        value: 20,
        prefix: '+',
        suffix: '',
        label: 'convênios e planos de saúde atendidos pela equipe',
      },
      {
        value: 48,
        prefix: '',
        suffix: 'x',
        label: 'parcelamento facilitado em pacotes Alinha Face',
      },
      {
        value: 100,
        prefix: '',
        suffix: '%',
        label: 'protocolos guiados por diagnóstico e planejamento digital',
      },
    ],
  },

  proceduresSection: {
    eyebrow: 'Procedimentos',
    title: 'Tratamentos que realizamos com precisão clínica',
    subtitle:
      'Filtre por área de atuação e abra cada procedimento para ver objetivo clínico, indicação e protocolo de atendimento.',
    categories: ['Todos', 'Ortognática', 'ATM', 'Sisos', 'Diagnóstico'] as ProcedureCategory[],
  },

  procedures: [
    {
      id: 'ortognatica',
      title: 'Cirurgia Ortognática',
      category: 'Ortognática',
      subtitle: 'Bucomaxilofacial · Harmonia & Mordida',
      code: 'PROC · 01',
      image: 'art/art-ortognatica.jpg',
      imageAlt: 'Ilustração isométrica de alinhamento esquelético maxilomandibular',
      summary:
        'Correção de desalinhamentos ósseos da mandíbula e da maxila para restaurar mordida, respiração e equilíbrio estético facial.',
      whatIs: 'Correção de desalinhamentos ósseos da mandíbula e da maxila.',
      objective:
        'Corrigir o queixo muito para a frente ou para trás, melhorando significativamente a mordida, as funções respiratórias e a harmonia estética facial.',
      highlights: [
        'Planejamento cirúrgico virtual 3D com guias impressos',
        'Acesso 100% intrabucal, sem cicatrizes externas na face',
        'Acompanhamento integrado com ortodontia e fisioterapia',
      ],
      duration: 'Protocolo hospitalar · Equipe completa',
      recovery: 'Acompanhamento próximo no pós-operatório',
    },
    {
      id: 'atm',
      title: 'Tratamento da ATM',
      category: 'ATM',
      subtitle: 'Articulação Temporomandibular',
      code: 'PROC · 02',
      image: 'art/art-atm.jpg',
      imageAlt: 'Ilustração isométrica de equilíbrio biomecânico da articulação temporomandibular',
      summary:
        'Abordagem clínica e cirúrgica minimamente invasiva para aliviar dores crônicas na face, estalos, travamentos e desgaste articular.',
      whatIs:
        'Abordagem clínica e cirúrgica (muitas vezes minimamente invasiva) para disfunções na articulação da mandíbula.',
      objective:
        'Aliviar dores crônicas na face e de cabeça, tratar travamentos, estalos e o desgaste articular, devolvendo o conforto ao mastigar e falar.',
      highlights: [
        'Diagnóstico diferencial entre dor muscular e alteração intra-articular',
        'Protocolos conservadores e minimamente invasivos individualizados',
        'Foco em estabilidade funcional e alívio sustentado da dor',
      ],
      duration: 'Avaliação clínica + exames de imagem',
      recovery: 'Retorno rápido às atividades cotidianas',
    },
    {
      id: 'sisos',
      title: 'Extração de Sisos',
      category: 'Sisos',
      subtitle: 'Terceiros Molares · Cirurgia Segura',
      code: 'PROC · 03',
      image: 'art/art-sisos.jpg',
      imageAlt: 'Ilustração isométrica de arcada modular e remoção guiada de terceiro molar',
      summary:
        'Remoção segura de dentes inclusos ou impactados, prevenindo infecções, dores severas, cistos e desalinhamento da arcada.',
      whatIs: 'Procedimento cirúrgico para a remoção dos terceiros molares (dentes do siso).',
      objective:
        'Realizar a remoção segura dos dentes que não têm espaço na arcada, reduzindo riscos de infecções, dores severas, desalinhamento dos demais dentes e cistos.',
      highlights: [
        'Possibilidade de remover os quatro sisos em um único procedimento',
        'Avaliação tomográfica da proximidade com estruturas nobres',
        'Protocolo focado em conforto cirúrgico e recuperação acelerada',
      ],
      duration: 'Procedimento ambulatorial seguro',
      recovery: 'Orientação completa e suporte pós-operatório',
    },
    {
      id: 'artroscopia-atm',
      title: 'Artroscopia e Infiltração da ATM',
      category: 'ATM',
      subtitle: 'ATM · Minimamente Invasivo (editar)',
      code: 'PROC · 04',
      image: 'art/art-artroscopia.jpg',
      imageAlt: 'Ilustração isométrica de microacesso artroscópico na articulação',
      summary:
        'Técnicas de microacesso e viscossuplementação articular voltadas à redução de inflamação, melhora da mobilidade e proteção da cartilagem.',
      whatIs:
        'Procedimento minimamente invasivo guiado por microcâmera ou infiltração intra-articular direcionada (texto de referência editável).',
      objective:
        'Reduzir aderências e inflamações intra-articulares, melhorar a abertura bucal e acelerar o controle da dor sem cirurgias abertas.',
      highlights: [
        'Microincisões discretas com mínima agressão tecidual',
        'Associação com ácido hialurônico quando indicado clinicamente',
        'Alta agilidade de recuperação funcional',
      ],
      duration: 'Curta duração · Protocolo controlado',
      recovery: 'Reabilitação precoce da abertura bucal',
    },
    {
      id: 'apneia-sono',
      title: 'Cirurgia para Apneia do Sono',
      category: 'Ortognática',
      subtitle: 'Via Aérea · Avanço Maxilomandibular',
      code: 'PROC · 05',
      image: 'art/art-apneia.jpg',
      imageAlt: 'Ilustração isométrica de ampliação do corredor respiratório superior',
      summary:
        'Avanço esquelético planejado para ampliar de forma definitiva o espaço das vias aéreas superiores em casos de apneia obstrutiva.',
      whatIs:
        'Cirurgia ortognática direcionada ao ganho volumétrico da via aérea superior em pacientes com apneia obstrutiva do sono.',
      objective:
        'Promover abertura estrutural estável da passagem de ar durante o sono, melhorando oxigenação, descanso noturno e qualidade de vida.',
      highlights: [
        'Análise volumétrica 3D da via aérea pré e pós-planejamento',
        'Alternativa estrutural para casos refratários ao CPAP',
        'Benefício simultâneo na função respiratória e estética facial',
      ],
      duration: 'Planejamento integrado com medicina do sono',
      recovery: 'Acompanhamento clínico estruturado',
    },
    {
      id: 'planejamento-3d',
      title: 'Planejamento Virtual 3D',
      category: 'Diagnóstico',
      subtitle: 'Tomografia & Simulação Digital',
      code: 'PROC · 06',
      image: 'art/art-planejamento-3d.jpg',
      imageAlt: 'Ilustração isométrica de camadas tomográficas e modelagem virtual 3D',
      summary:
        'Mapeamento tomográfico e simulação milimétrica pré-operatória que garante previsibilidade clínica, estética e funcional antes da cirurgia.',
      whatIs:
        'Integração entre tomografia computadorizada, escaneamento intraoral e software cirúrgico 3D (texto de referência editável).',
      objective:
        'Visualizar cada movimentação óssea com precisão milimétrica antes do centro cirúrgico, reduzindo tempo operatório e aumentando a segurança.',
      highlights: [
        'Simulação tridimensional compartilhada com o paciente na consulta',
        'Confecção de guias cirúrgicos personalizados de alta exatidão',
        'Documentação técnica clara para liberação junto a convênios',
      ],
      duration: 'Etapa pré-operatória dedicada',
      recovery: 'Mais previsibilidade em todo o tratamento',
    },
  ] as ProcedureItem[],

  journey: {
    eyebrow: 'Método Alinha Face',
    title: 'Do primeiro diagnóstico à alta, com critério em cada etapa.',
    subtitle:
      'Seguimos uma jornada clínica transparente para que você entenda cada decisão, exame e prazo antes de iniciar o procedimento.',
    image: 'art/art-processo.jpg',
    imageAlt: 'Ilustração isométrica em três estágios da jornada clínica Alinha Face',
    steps: [
      {
        code: '01 · DIAGNÓSTICO',
        title: 'Avaliação detalhada e exames 3D',
        description:
          'Escuta ativa das queixas de dor, mordida ou respiração combinada a exames de imagem e análise facial completa.',
        deliverable: 'Laudo clínico + plano inicial',
        meta: 'Etapa 01 de 03',
      },
      {
        code: '02 · PLANEJAMENTO',
        title: 'Simulação digital e cobertura clara',
        description:
          'Desenhamos cada movimento em ambiente 3D e apresentamos toda a documentação necessária para convênio, particular ou parcelamento.',
        deliverable: 'Simulação 3D + orçamento transparente',
        meta: 'Etapa 02 de 03',
      },
      {
        code: '03 · EXECUÇÃO & PÓS',
        title: 'Cirurgia segura e suporte próximo',
        description:
          'Procedimento conduzido por equipe bucomaxilofacial experiente, com acompanhamento atento em todas as fases da recuperação.',
        deliverable: 'Protocolo pós-operatório assistido',
        meta: 'Etapa 03 de 03',
      },
    ] as JourneyStep[],
  },

  differentials: {
    eyebrow: 'Por que a Alinha Face',
    title: 'Rigor cirúrgico e atendimento próximo em cada decisão.',
    description:
      'Nossa missão é oferecer cirurgia bucomaxilofacial com diagnóstico preciso, tecnologia atualizada e previsibilidade real para o paciente.',
    ctaLabel: 'Iniciar avaliação',
    items: [
      {
        number: '01',
        title: 'Diagnóstico criterioso',
        description:
          'Avaliamos a causa estrutural das dores na ATM, alterações de mordida e apneia antes de indicar qualquer intervenção.',
      },
      {
        number: '02',
        title: 'Tecnologia e previsibilidade 3D',
        description:
          'Protocolos apoiados por tomografia, planejamento digital e documentação técnica completa para máxima segurança.',
      },
      {
        number: '03',
        title: 'Acesso facilitado ao tratamento',
        description:
          'Suporte dedicado para verificação de mais de 20 convênios, atendimento particular transparente e pacotes em até 48x.',
      },
      {
        number: '04',
        title: 'Acompanhamento humano e próximo',
        description:
          'Equipe acessível do primeiro contato ao pós-operatório, com comunicação clara em todas as etapas da recuperação.',
      },
    ] as DifferentialItem[],
    values: ['Precisão', 'Segurança', 'Acolhimento', 'Transparência', 'Previsibilidade'],
  },

  payments: {
    eyebrow: 'Formas de pagamento',
    title: 'Condições claras para viabilizar seu tratamento',
    subtitle:
      'Atendemos os principais planos de saúde, consultas particulares com transparência e pacotes próprios com parcelamento estendido.',
    options: [
      {
        id: 'convenios',
        code: 'OPÇÃO · 01',
        title: 'Convênios e Planos de Saúde',
        subtitle: 'Mais de 20 operadoras',
        description:
          'Aceitamos diversos planos. Consulte a nossa equipe para verificar se o seu convênio cobre o procedimento desejado.',
        tags: [
          'Amil',
          'Unimed',
          'Bradesco',
          'SulAmérica',
          'Porto Seguro',
          'Omint',
          'Care Plus',
          'Allianz',
          '+12 planos',
        ],
        ctaLabel: 'Consultar meu convênio',
      },
      {
        id: 'particular',
        code: 'OPÇÃO · 02',
        title: 'Atendimento Particular',
        subtitle: 'Transparência em atendimento',
        description:
          'Para quem não possui plano, oferecemos atendimento personalizado com tabela pré-definida e foco total na excelência técnica.',
        tags: [
          'Tabela pré-definida',
          'Consultas e retornos',
          'Plano de custos claro',
          'Pequenas cirurgias',
        ],
        ctaLabel: 'Solicitar informações',
      },
      {
        id: 'pacotes',
        code: 'OPÇÃO · 03',
        title: 'Pacotes Alinha Face',
        subtitle: 'Parcelamento em até 48x',
        description:
          'Seu tratamento e cirurgia parcelados em até 48x, no boleto ou cartão, com acompanhamento completo da equipe.',
        tags: ['Até 48x', 'Boleto ou cartão', 'Planejamento incluso', 'Condições sob medida'],
        ctaLabel: 'Simular parcelamento',
      },
    ] as PaymentOption[],
  },

  testimonials: {
    eyebrow: 'Depoimentos de pacientes',
    title: 'Resultados reais na rotina de quem passou pela equipe',
    items: [
      {
        id: 'josenice',
        quote:
          'Sofria com dores de cabeça constantes. Apertava minha boca e doía muito. Fiz minha cirurgia em 2018 e nunca mais voltou.',
        author: 'Josenice R.',
        procedure: 'Tratamento da ATM',
        year: '2018',
      },
      {
        id: 'tania',
        quote:
          'Retirei os quatro sisos em um único procedimento, com recuperação rápida e acompanhamento muito atencioso da equipe.',
        author: 'Tânia P.',
        procedure: 'Extração de Sisos',
        year: 'Paciente verificada',
      },
      {
        id: 'mario',
        quote:
          'Minha apneia foi resolvida na cirurgia ortognática. Fiz em 2022 e não me arrependo.',
        author: 'Mário B.',
        procedure: 'Cirurgia Ortognática',
        year: '2022',
      },
    ] as TestimonialItem[],
  },

  contact: {
    eyebrow: 'Contato',
    title: 'Vamos falar sobre o seu próximo passo?',
    description:
      'Conte qual procedimento ou sintoma motivou sua busca. Nossa equipe retorna com orientações sobre avaliação, cobertura de convênio e opções de atendimento.',
    profiles: [
      'Paciente (primeira avaliação)',
      'Paciente com encaminhamento ortodôntico',
      'Familiar / Responsável',
      'Dentista ou Ortodontista parceiro',
      'Outro',
    ],
    interestOptions: [
      'Cirurgia Ortognática',
      'Tratamento da ATM',
      'Extração de Sisos',
      'Artroscopia / Infiltração da ATM',
      'Cirurgia para Apneia do Sono',
      'Consulta sobre Convênio / Pacotes 48x',
    ],
  },

  quiz: {
    eyebrow: 'Avaliação gratuita · Alinha Face',
    title: 'Triagem rápida em 4 passos',
    subtitle:
      'Responda às perguntas abaixo para direcionarmos o atendimento certo no WhatsApp da nossa equipe.',
    questions: [
      {
        id: 'objetivo',
        prompt: 'Qual procedimento ou questão você deseja avaliar?',
        options: [
          'Cirurgia Ortognática (mordida / queixo / harmonia facial)',
          'Tratamento da ATM (dor na face, estalos ou travamento)',
          'Extração de Sisos (inclusos, dor ou indicação ortodôntica)',
          'Apneia do Sono ou dificuldade respiratória',
        ],
      },
      {
        id: 'sintomas',
        prompt: 'Há quanto tempo você convive com esse incômodo ou busca esse tratamento?',
        options: [
          'Comecei a pesquisar recentemente',
          'Sinto desconforto há alguns meses',
          'Convivo com isso há mais de 1 ano',
          'Já tenho indicação de dentista ou ortodontista',
        ],
      },
      {
        id: 'modalidade',
        prompt: 'Qual modalidade de atendimento faz mais sentido para você hoje?',
        options: [
          'Quero verificar cobertura pelo meu convênio',
          'Atendimento particular',
          'Pacote Alinha Face parcelado em até 48x',
          'Ainda não decidi, quero orientação da equipe',
        ],
      },
    ],
  },

  footer: {
    statement: 'Diagnóstico preciso e cuidado bucomaxilofacial com previsibilidade.',
    ctaLabel: 'Agendar avaliação',
    columns: [
      {
        heading: 'Navegação',
        links: [
          { label: 'Início', href: '#hero' },
          { label: 'Quem somos', href: '#sobre' },
          { label: 'Procedimentos', href: '#procedimentos' },
          { label: 'Diferenciais', href: '#diferenciais' },
          { label: 'Pagamentos', href: '#pagamentos' },
        ],
      },
      {
        heading: 'Procedimentos',
        links: [
          { label: 'Cirurgia Ortognática', href: '#procedimentos' },
          { label: 'Tratamento da ATM', href: '#procedimentos' },
          { label: 'Extração de Sisos', href: '#procedimentos' },
          { label: 'Apneia do Sono', href: '#procedimentos' },
          { label: 'Planejamento 3D', href: '#procedimentos' },
        ],
      },
      {
        heading: 'Atendimento',
        links: [
          { label: '+55 (11) 99016-7084', href: 'https://wa.me/5511990167084', external: true },
          { label: '@alinhaface', href: 'https://www.instagram.com/alinhaface/', external: true },
          { label: 'contato@alinhaface.com.br', href: 'mailto:contato@alinhaface.com.br' },
          { label: 'Formulário de contato', href: '#contato' },
        ],
      },
    ],
  },
};
