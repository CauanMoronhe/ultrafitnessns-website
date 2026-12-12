const ALLOWED_EXTERNAL_HOSTS = Object.freeze(
  new Set(['www.instagram.com', 'www.google.com', 'wa.me']),
)

function validateHttpsUrl(rawUrl, allowedPathPrefix) {
  const parsed = new URL(rawUrl)
  if (
    parsed.protocol !== 'https:' ||
    !ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname) ||
    !parsed.pathname.startsWith(allowedPathPrefix)
  ) {
    throw new Error('URL externa não autorizada.')
  }
  return parsed.href
}

export const WHATSAPP_DISPLAY = '(37) 99100-2326'

export function buildWhatsAppUrl(mensagem) {
  const baseUrl = new URL('https://wa.me/5537991002326')
  if (typeof mensagem === 'string' && mensagem.trim().length > 0) {
    baseUrl.searchParams.set('text', mensagem.trim())
  }
  return validateHttpsUrl(baseUrl.href, '/5537991002326')
}

export const WHATSAPP_URL = buildWhatsAppUrl(
  'Olá! Gostaria de mais informações sobre a Academia Ultra Fitness NS.',
)

export const INSTAGRAM_URL = validateHttpsUrl(
  'https://www.instagram.com/ultrafitnessns/',
  '/ultrafitnessns/',
)

export const GOOGLE_MAPS_DIRECTIONS_URL = validateHttpsUrl(
  'https://www.google.com/maps/search/?api=1&query=-19.85257442644418,-44.97903522878068',
  '/maps/search/',
)

export const GOOGLE_MAPS_EMBED_URL = validateHttpsUrl(
  'https://www.google.com/maps/embed?origin=mfe&pb=!1m4!2m1!1s-19.85257442644418,-44.97903522878068!5e1!6i18!3m1!1spt-BR!5m1!1spt-BR',
  '/maps/embed',
)

export const PLANOS = Object.freeze(
  [
    {
      id: 1,
      nome: 'DIÁRIA',
      parcela: '',
      valor: '20',
      centavos: ',00',
      formaPagamento: 'Cartão ou Pix',
      dinheiro: 'R$ 20,00 no dinheiro',
      descricao: 'Acesso avulso para treinar um dia com toda a estrutura.',
    },
    {
      id: 3,
      nome: 'MENSAL 3X NA SEMANA',
      parcela: '',
      valor: '90',
      centavos: ',00',
      formaPagamento: 'Cartão ou Pix',
      dinheiro: 'R$ 80,00 no dinheiro',
      descricao: 'Ideal para quem treina até 3 dias por semana.',
    },
    {
      id: 2,
      nome: 'MENSAL TODOS OS DIAS',
      parcela: '',
      valor: '110',
      centavos: ',00',
      formaPagamento: 'Cartão ou Pix',
      dinheiro: 'R$ 100,00 no dinheiro',
      descricao: 'Acesso livre todos os dias da semana, dentro do horário de funcionamento.',
    },
    {
      id: 4,
      nome: 'TRIMESTRAL',
      parcela: '3x',
      valor: '89',
      centavos: ',90',
      formaPagamento: 'No cartão',
      dinheiro: null,
      descricao: 'Plano de 3 meses com condição especial no cartão.',
    },
    {
      id: 5,
      nome: 'SEMESTRAL',
      parcela: '6x',
      valor: '99',
      centavos: ',90',
      formaPagamento: 'No cartão',
      dinheiro: null,
      descricao: 'Consistência e praticidade em 6 meses de treino.',
    },
    {
      id: 6,
      nome: 'ANUAL',
      parcela: '12x',
      valor: '89',
      centavos: ',90',
      formaPagamento: 'No cartão',
      dinheiro: null,
      descricao: 'Melhor custo-benefício para manter sua evolução o ano todo.',
      destaque: true,
      seloDestaque: 'Mais vantajoso',
    },
  ].map((plano) => Object.freeze(plano)),
)

export const FOTOS_ESTRUTURA = Object.freeze(
  [
    {
      id: 'salao-principal',
      src: '/galeria/salao-principal.jpg',
      categoria: 'Musculação',
      titulo: 'Salão Principal',
      descricao: 'Amplo espaço de treino com equipamentos modernos e dois andares.',
      alt: 'Vista ampla do salão principal de musculação da Academia Ultra Fitness NS',
    },
    {
      id: 'area-cardio',
      src: '/galeria/area-cardio.jpg',
      categoria: 'Cardio',
      titulo: 'Área de Esteiras',
      descricao: 'Esteiras profissionais Movement no mezanino para seu treino aeróbico.',
      alt: 'Fileira de esteiras profissionais Movement na área de cardio',
    },
    {
      id: 'spinning',
      src: '/galeria/spinning.jpg',
      categoria: 'Aeróbico',
      titulo: 'Bikes de Spinning',
      descricao: 'Bikes de alta performance com vista panorâmica da academia.',
      alt: 'Bikes de spinning no mezanino da Academia Ultra Fitness NS',
    },
    {
      id: 'crossover-cabos',
      src: '/galeria/crossover-cabos.jpg',
      categoria: 'Polias e Cabos',
      titulo: 'Crossover e Espelhos',
      descricao: 'Estações de polias completas, espelhos amplos e área de pesos livres.',
      alt: 'Área de crossover, cabos e espelhos com halteres ao fundo',
    },
    {
      id: 'treino-inferiores',
      src: '/galeria/treino-inferiores.jpg',
      categoria: 'Inferiores',
      titulo: 'Máquinas de Pernas',
      descricao: 'Linha completa de aparelhos isolados e articulados para membros inferiores.',
      alt: 'Equipamentos para treino de pernas e inferiores na Academia Ultra Fitness NS',
    },
    {
      id: 'treino-superiores',
      src: '/galeria/treino-superiores.jpg',
      categoria: 'Superiores',
      titulo: 'Peitoral e Supino',
      descricao: 'Equipamentos biomecânicos para treinos seguros de superiores.',
      alt: 'Aparelhos de peck deck e bancos de supino da Academia Ultra Fitness NS',
    },
    {
      id: 'area-forca',
      src: '/galeria/area-forca.jpg',
      categoria: 'Força',
      titulo: 'Carga Livre e Leg Press',
      descricao: 'Equipamentos robustos de carga com anilhas para máxima evolução.',
      alt: 'Equipamentos de força, glúteo e leg press com anilhas',
    },
    {
      id: 'recepcao',
      src: '/galeria/recepcao.jpg',
      categoria: 'Atendimento',
      titulo: 'Recepção e Entrada',
      descricao: 'Ambiente acolhedor com controle de acesso e espaço de suplementos.',
      alt: 'Recepção moderna e entrada principal da Academia Ultra Fitness NS',
    },
  ].map((foto) => Object.freeze(foto)),
)
