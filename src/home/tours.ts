export interface TourStep {
  readonly focus: string
  readonly text: string
  readonly isNew?: boolean
}

export type TourId = 'hoje' | 'santos' | 'missario' | 'oracoes' | 'aprender' | 'menu'

const EDITIONS: Readonly<Record<TourId, number>> = { hoje: 2, santos: 2, missario: 2, oracoes: 2, aprender: 2, menu: 3 }

export const tourKey = (id: TourId, edition = EDITIONS[id]): string => `${id}:${edition}`

interface Place {
  readonly tab: Exclude<TourId, 'menu'>
  readonly parte?: string
  readonly isMenuOpen: boolean
  readonly isCovered: boolean
}

export function tourPlace({ tab, parte = 'dia', isMenuOpen, isCovered }: Place): TourId | null {
  if (isMenuOpen) return 'menu'
  if (isCovered || (tab === 'missario' && parte !== 'dia')) return null
  return tab
}

export const TOUR_LABEL: Readonly<Record<TourId, string>> = {
  hoje: 'Conhecendo a tela Hoje',
  santos: 'Conhecendo a aba Santos',
  missario: 'Conhecendo o Missário',
  oracoes: 'Conhecendo as orações',
  aprender: 'Conhecendo o Aprender',
  menu: 'Conhecendo o menu',
}

export const TOURS: Readonly<Record<TourId, readonly TourStep[]>> = {
  hoje: [
    { focus: '.day-hero-text', text: 'O que a Igreja celebra hoje. Em "Mensagem do dia" você lê a história e, se quiser, manda para alguém.' },
    { focus: '.week-strip', text: 'Toque num dia da semana e a tela muda para ele. O ponto dourado marca uma festa.' },
    { focus: '.home-tiles', text: 'O Evangelho da Missa de hoje e uma oração para este momento do dia.' },
    { focus: '.home-rows', text: 'O que está acontecendo agora: o canto do dia, uma novena em andamento, uma festa que se aproxima.' },
    { focus: '.menu-button', text: 'Neste menu ficam a sua paróquia, o calendário, os costumes e tradições, o caderno da Missa e os ajustes.' },
    { focus: '.tab-bar', text: 'E aqui embaixo, os Santos, o Missário, as Orações e o Aprender. Cada um mostra o que tem na primeira vez que você abre.' },
  ],
  santos: [
    { focus: '.featured-window', text: 'Um santo para conhecer hoje. Toque no vitral e ele acende.' },
    { focus: '.door-grid', text: 'Santos que viveram algo parecido com o que você vive, ou que tinham o seu jeito.' },
    { focus: '.discover-tiles', text: 'Pessoas que Jesus encontrou no Evangelho, e como reconhecer as imagens que você vê na Igreja.' },
    { focus: '.cloud', text: 'Todos os santos. Procure pelo nome, pelo dia ou por uma palavra.' },
  ],
  missario: [
    { focus: '.page .segmented', text: '"O dia" prepara você para a Missa, "A Missa" mostra cada parte da celebração, "Tridentina" apresenta a Missa do Missal de 1962, e no "Caderno" você anota o que tocou o seu coração.' },
    { focus: '.week-strip', text: 'Escolha a Missa que quer preparar, por exemplo a do próximo domingo. Deslize para mudar de semana.' },
    { focus: '.readings-card', text: 'As leituras que você vai ouvir. Logo abaixo, o sentido da semana, para ler antes de ir à Igreja.' },
    { focus: '.day-links', text: 'A mensagem do dia traz os costumes, algo para viver e o que rezar. No caderno você guarda o que ficou da Missa.' },
  ],
  oracoes: [
    { focus: '.moment-card', text: 'Uma oração para este momento. Ela muda com a hora: manhã, Angelus, noite.' },
    { focus: '.duo', text: 'O terço corre sozinho, com voz se você quiser. A oração da manhã e da noite e a Via-Sacra vão passo a passo.' },
    { focus: '.category-grid', text: 'As primeiras orações, as de Nossa Senhora, as do dia a dia, os salmos e as novenas. A busca procura em todas.' },
    { focus: '.prayer-group', text: 'Toque numa oração para ler, ouvir e saber de onde ela vem. Muitas podem ser ouvidas também em latim.' },
  ],
  aprender: [
    { focus: '.first-path', text: 'Nunca foi à Missa, ou faz tempo? Comece por aqui. São poucas telas, uma de cada vez.' },
    { focus: '.topic-picker', text: 'A Missa, o terço, a confissão e outros temas. Muitos têm animações que mostram como se faz.' },
    { focus: '.path-shelf', text: 'Caminhos curtos para quando a vontade esfria, para ser batizado ou para achar o seu lugar na Igreja.' },
    { focus: '.custom-shelf', text: 'O que nossos avós faziam em cada época do ano, de onde vem e como fazer hoje.' },
  ],
  menu: [
    { focus: '.menu-search', text: 'Procura em tudo: santos, orações, temas e costumes.' },
    { focus: '[data-tour="Meu dia com Deus"]', text: 'Lembretes para rezar, na hora que você escolher. Todos começam desligados.' },
    { focus: '[data-tour="Minha paróquia"]', text: 'Encontre a sua Igreja e guarde os horários de Missa. Eles aparecem em Hoje.' },
    { focus: '[data-tour="Mural de orações"]', text: 'Peça oração por algo que você está vivendo e reze pelo que os outros pediram.', isNew: true },
    { focus: '[data-tour="Rezar junto"]', text: 'Para rezar com outras pessoas, na mesma sala ou cada um na sua casa.' },
    { focus: '.menu-group[aria-label="Ler e consultar"]', text: 'A Bíblia inteira, o Catecismo e o que é cada palavra que você ouve na Igreja. Toque num versículo para guardar, enviar ou entender melhor.', isNew: true },
    { focus: '[data-tour="Costumes e tradições"]', text: 'Festas e costumes de cada época, com a história e o jeito de fazer.' },
    { focus: '[data-tour="Ajustes"]', text: 'Letra maior, cartões da tela Hoje e a cópia dos seus dados. É lá também que você revê este passeio.' },
  ],
}

export function tourSteps(id: TourId, seen: readonly string[]): readonly TourStep[] {
  const isReturning = seen.includes(tourKey(id, EDITIONS[id] - 1))
  return isReturning ? TOURS[id].filter(({ isNew }) => isNew) : TOURS[id]
}
