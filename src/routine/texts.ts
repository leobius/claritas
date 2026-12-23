import type { Season } from '../liturgy/types'
import type { MomentId } from '../storage/routine'

type SeasonTexts = Readonly<Partial<Record<Season, readonly string[]>>>

export const COMMON_TEXTS: Readonly<Record<MomentId, readonly string[]>> = {
  manha: [
    'Antes das mensagens, entregue o dia a Deus.',
    'Um sinal da cruz, e o dia já começa com Deus.',
    'Ofereça a Deus o que hoje vai ser difícil.',
    'Quem guarda você não dorme. Comece o dia com Deus.',
    'Um momento com Deus antes de sair de casa.',
  ],
  angelus: [
    'Pare um minuto: o Verbo se fez carne e habitou entre nós.',
    'No meio do dia, uma pausa com Nossa Senhora.',
    'O sino da Igreja toca para isto. Reze também.',
  ],
  terco: [
    'Reze sem pressa, com Nossa Senhora.',
    'Leve alguém no coração em cada dezena.',
    'Olhe para Jesus com os olhos de Maria.',
    'Se hoje não der para rezar todo, comece por uma dezena.',
  ],
  noite: [
    'Agradeça o dia, peça perdão e descanse em paz.',
    'O que de bom aconteceu hoje? Conte a Deus.',
    'Entregue a Deus o que pesou hoje e durma em paz.',
    'Reze por alguém que precisa de você.',
    'Deus cuida de tudo enquanto você dorme.',
  ],
}

export const SEASON_TEXTS: Readonly<Record<MomentId, SeasonTexts>> = {
  manha: {
    advento: ['O Senhor está perto. Prepare o coração.', 'Mais um dia de espera pelo Natal. Comece com Deus.'],
    natal: ['Deus se fez menino por você. Dê bom dia a Ele.', 'Jesus nasceu. Comece o dia agradecendo.'],
    quaresma: ['É Quaresma: comece o dia voltando para Deus.', 'Escolha com Deus um pequeno sacrifício para hoje.'],
    triduo: ['Nestes dias santos, comece o dia perto da cruz.'],
    pascoa: ['Cristo ressuscitou. Comece o dia com alegria.', 'O Senhor está vivo e vai com você hoje.'],
  },
  angelus: {
    advento: ['O anjo anunciou a Maria. Espere com ela pelo Natal.'],
    natal: ['O Verbo se fez carne: é o Natal numa oração.'],
    pascoa: ['No Tempo Pascal ele toma o lugar do Angelus. Reze de pé.', 'Alegre-se com Nossa Senhora: Cristo ressuscitou.'],
  },
  terco: {
    advento: ['Espere o Natal com Maria.'],
    natal: ['Olhe o Menino com os olhos de Maria.'],
    quaresma: ['Acompanhe Jesus até a cruz, com Maria.'],
    triduo: ['Fique ao pé da cruz, com Maria.'],
    pascoa: ['Alegre-se com Maria: Cristo ressuscitou.'],
  },
  noite: {
    advento: ['Mais um dia de espera. Agradeça antes de dormir.'],
    natal: ['Termine o dia em silêncio, diante do Menino.'],
    quaresma: ['Olhe o dia com Deus e peça a graça de recomeçar.'],
    triduo: ['Fique um pouco em silêncio com Jesus.'],
    pascoa: ['Cristo venceu a morte. Descanse em paz.'],
  },
}

export function textsFor(moment: MomentId, season: Season): readonly string[] {
  const ofSeason = SEASON_TEXTS[moment][season] ?? []
  const isReginaCaeli = moment === 'angelus' && season === 'pascoa'
  return isReginaCaeli ? ofSeason : [...ofSeason, ...COMMON_TEXTS[moment]]
}
