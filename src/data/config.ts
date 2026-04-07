export const CLINIC = {
  name: 'Dr. Leandro Marques Dutra',
  tagline: 'Ortopedista Especializado em Alívio da Dor',
  city: 'Brasília',
  state: 'DF',
  phone: '(61) 9xxxx-xxxx',
  whatsapp: '5561900000000',
  whatsappMessage: 'Olá! Gostaria de agendar uma consulta com o Dr. Leandro Marques Dutra.',
  address: 'SGAS 610, Conjunto A, Sala 200 — Asa Sul',
  cep: '70200-700',
  crm: 'CRM/DF 00000',
  rqe: 'RQE 00000',
  googleMapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3839.0!2d-47.88!3d-15.79!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDQ3JzI0LjAiUyA0N8KwNTInNDguMCJX!5e0!3m2!1spt-BR!2sbr!4v1',
  googleReviewsRating: '4.9',
  googleReviewsCount: '284',
}

export const STATS = [
  { value: '+5.000', label: 'Procedimentos realizados' },
  { value: '12', label: 'Convênios aceitos' },
  { value: '+3.000', label: 'Pacientes atendidos' },
  { value: '8', label: 'Profissionais especializados' },
]

export const HERO_DIFFERENTIALS = [
  {
    icon: 'Bone' as const,
    title: 'Ortopedia Avançada',
    description: 'Diagnóstico preciso com tecnologia de ponta',
  },
  {
    icon: 'Syringe' as const,
    title: 'Tratamento Interventivo da Dor',
    description: 'Procedimentos minimamente invasivos',
  },
  {
    icon: 'HeartPulse' as const,
    title: 'Reabilitação Completa',
    description: 'Recuperação funcional e qualidade de vida',
  },
]

export const CONDITIONS = [
  {
    category: 'Lesões Articulares',
    items: [
      'Artrose de joelho',
      'Artrose de quadril',
      'Lesão de menisco',
      'Instabilidade articular',
      'Condromalácia patelar',
      'Bursite',
    ],
  },
  {
    category: 'Patologias da Coluna',
    items: [
      'Hérnia de disco',
      'Lombalgia crônica',
      'Estenose do canal',
      'Cervicalgia',
      'Dor ciática',
      'Espondilolistese',
    ],
  },
  {
    category: 'Lesões Esportivas',
    items: [
      'Ruptura de ligamento (LCA)',
      'Tendinite / Tendinopatia',
      'Lesão do manguito rotador',
      'Fascite plantar',
      'Epicondilite (cotovelo)',
      'Pubalgia',
    ],
  },
  {
    category: 'Doenças Degenerativas',
    items: [
      'Osteoporose',
      'Artrite reumatoide',
      'Osteoartrite',
      'Degeneração discal',
      'Espondiloartrose',
      'Fibromialgia',
    ],
  },
]

export const PROCEDURES = [
  {
    icon: 'Stethoscope' as const,
    title: 'Consulta Ortopédica',
    description:
      'Avaliação completa com exame clínico detalhado e diagnóstico por imagem quando necessário.',
  },
  {
    icon: 'Syringe' as const,
    title: 'Infiltrações Articulares',
    description:
      'Aplicação guiada por ultrassom para alívio rápido da dor e inflamação articular.',
  },
  {
    icon: 'Droplets' as const,
    title: 'Viscossuplementação',
    description:
      'Reposição do ácido hialurônico articular para restaurar a lubrificação e reduzir o atrito.',
  },
  {
    icon: 'Dna' as const,
    title: 'Medicina Regenerativa',
    description:
      'Terapias biológicas avançadas para estimular a regeneração tecidual natural.',
  },
  {
    icon: 'FlaskConical' as const,
    title: 'PRP (Plasma Rico em Plaquetas)',
    description:
      'Concentrado autólogo de fatores de crescimento para acelerar a cicatrização.',
  },
  {
    icon: 'Target' as const,
    title: 'Bloqueios Anestésicos',
    description:
      'Bloqueio neural guiado para controle preciso da dor em nervos específicos.',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Maria S.',
    text: 'Sofria com dores no joelho há anos e não conseguia mais caminhar normalmente. Após o tratamento com o Dr. Leandro, recuperei minha mobilidade. Profissional excepcional!',
    rating: 5,
  },
  {
    name: 'João P.',
    text: 'Excelente médico! Muito atencioso e explicou cada detalhe do meu tratamento. A infiltração que fiz resolveu minha dor no ombro em poucas sessões.',
    rating: 5,
  },
  {
    name: 'Ana C.',
    text: 'Após anos sofrendo com hérnia de disco, finalmente encontrei um tratamento eficaz. O Dr. Leandro é muito competente e humano. Recomendo a todos!',
    rating: 5,
  },
]

export const ABOUT_PARAGRAPHS = [
  'O consultório do Dr. Leandro Marques Dutra é referência em ortopedia e tratamento da dor em Brasília-DF. Com uma equipe multidisciplinar altamente qualificada, oferecemos diagnóstico preciso e tratamentos personalizados para devolver a qualidade de vida aos nossos pacientes.',
  'Nossa estrutura conta com equipamentos de última geração, incluindo ultrassom para procedimentos guiados, sala de procedimentos intervencionistas e espaço dedicado à reabilitação. Tudo pensado para proporcionar o melhor atendimento.',
  'Acreditamos que cada paciente é único. Por isso, nossos protocolos de tratamento são individualizados, combinando técnicas conservadoras e intervencionistas para alcançar o melhor resultado com o menor tempo de recuperação.',
  'Trabalhamos com os principais convênios médicos da região e oferecemos condições especiais para atendimento particular. Agende sua consulta e descubra como podemos ajudar no seu alívio da dor.',
]

export const FAQ = [
  {
    question: 'Preciso de encaminhamento para agendar uma consulta?',
    answer:
      'Não é necessário encaminhamento médico. Você pode agendar diretamente pelo WhatsApp. Se tiver exames recentes, traga-os na consulta para uma avaliação mais completa.',
  },
  {
    question: 'Qual a diferença entre tratamento cirúrgico e conservador?',
    answer:
      'O tratamento conservador inclui medicamentos, fisioterapia e procedimentos minimamente invasivos como infiltrações e bloqueios. A cirurgia é indicada apenas quando os tratamentos conservadores não apresentam resultado satisfatório. Nossa equipe sempre prioriza a abordagem menos invasiva.',
  },
  {
    question: 'Qual o tempo de recuperação dos procedimentos?',
    answer:
      'Varia conforme o procedimento. Infiltrações e bloqueios têm recuperação imediata, com retorno às atividades no mesmo dia. Procedimentos regenerativos (PRP, viscossuplementação) podem necessitar de 24-72h de repouso relativo. Seu médico orientará o protocolo adequado.',
  },
  {
    question: 'Como faço para agendar minha consulta?',
    answer:
      'Basta clicar no botão "Agende pelo WhatsApp" em qualquer lugar desta página. Nossa equipe responde rapidamente e encontrará o melhor horário para você. Atendemos de segunda a sexta, das 8h às 18h.',
  },
]

export const CLINIC_PHOTOS = [
  { src: 'https://placehold.co/600x400/1565c0/ffffff?text=Recepção', alt: 'Recepção da clínica' },
  { src: 'https://placehold.co/600x400/1565c0/ffffff?text=Consultório', alt: 'Consultório médico' },
  { src: 'https://placehold.co/600x400/1565c0/ffffff?text=Sala+de+Procedimentos', alt: 'Sala de procedimentos' },
  { src: 'https://placehold.co/600x400/1565c0/ffffff?text=Reabilitação', alt: 'Espaço de reabilitação' },
]

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || CLINIC.whatsappMessage
  return `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(message)}`
}
