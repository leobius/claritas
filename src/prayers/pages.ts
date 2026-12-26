import type { ArtImage } from '../content/images'
import { PRAYER_ART } from './art'
import type { Prayer } from './types'

interface PageWords {
  readonly nome?: string
  readonly rotulo?: string
  readonly gancho: string
  readonly cor: string
}

export interface PrayerPage {
  readonly nome: string
  readonly rotulo: string
  readonly gancho: string
  readonly cor: string
  readonly art: ArtImage
}

type GuidedId = 'manha' | 'noite' | 'virada-do-ano'

type PageId = Exclude<keyof typeof PRAYER_ART, GuidedId>

const WORDS: Readonly<Record<PageId, PageWords>> = {
  'sinal-da-cruz': { rotulo: 'No começo e no fim de tudo', gancho: 'O essencial da fé num só gesto.', cor: '#a5532f' },
  'pai-nosso': { rotulo: 'A oração que Jesus ensinou', gancho: 'As palavras do próprio Cristo aos discípulos. O modelo de toda oração.', cor: '#8a6f3c' },
  'ave-maria': { rotulo: 'A saudação do anjo', gancho: 'O que o anjo disse, o que Isabel disse, e um pedido nosso.', cor: '#8c5a76' },
  'gloria-ao-pai': { rotulo: 'O louvor à Trindade', gancho: 'Não pede nada: só dá glória a Deus.', cor: '#a27c22' },
  'credo-apostolos': { rotulo: 'O resumo da fé', gancho: 'A fé em poucas linhas, como Roma a ensinava nos primeiros séculos.', cor: '#3f7d8c' },
  'oracao-de-fatima': { nome: 'Ó meu Jesus', rotulo: 'Oração de Fátima', gancho: 'Uma frase curta, para dizer depois de cada dezena do terço.', cor: '#6d6252' },
  'ato-de-contricao': { rotulo: 'Para pedir perdão', gancho: 'Para quem se arrepende e quer recomeçar.', cor: '#a8452f' },
  'salve-rainha': { rotulo: 'No fim do terço e do dia', gancho: 'A oração de quem está longe de casa e confia na Mãe.', cor: '#5a4a86' },
  'agradecimento-do-terco': { nome: 'Infinitas graças', rotulo: 'Agradecimento do terço', gancho: 'O obrigado que as famílias brasileiras dizem antes da Salve-Rainha.', cor: '#8e2f45' },
  'ladainha-de-nossa-senhora': { rotulo: 'Depois do terço e em maio', gancho: 'Cinquenta e quatro nomes de Maria, e a cada um: rogai por nós.', cor: '#8a3f3a' },
  angelus: { nome: 'Angelus', rotulo: 'O Anjo do Senhor', gancho: 'O sino toca, o trabalho para, e se lembra que Deus se fez homem.', cor: '#8d7030' },
  'regina-caeli': { nome: 'Regina Caeli', rotulo: 'Rainha do Céu, na Páscoa', gancho: 'A Igreja convida a Mãe a se alegrar: o Filho ressuscitou.', cor: '#a88020' },
  'lembrai-vos': { nome: 'Lembrai-vos', rotulo: 'Memorare, nas aflições', gancho: 'Ninguém que recorreu a ela foi desamparado.', cor: '#3e6a58' },
  'tota-pulchra': { nome: 'Tota pulchra es', rotulo: 'Antífonas da Imaculada', gancho: 'Sois toda formosa, ó Maria: o canto da festa de 8 de dezembro.', cor: '#3f6ea5' },
  'oferecimento-do-dia': { rotulo: 'Ao acordar', gancho: 'Entregar a Deus tudo o que o dia vai trazer.', cor: '#b0432f' },
  refeicoes: { nome: 'Antes e depois das refeições', rotulo: 'À mesa', gancho: 'Agradecer o pão e lembrar de quem não tem.', cor: '#5f7f84' },
  'vinde-espirito-santo': { rotulo: 'Antes de estudar e decidir', gancho: 'Para pedir luz antes de tudo o que importa.', cor: '#b6562a' },
  'alma-de-cristo': { nome: 'Alma de Cristo', rotulo: 'Depois da comunhão', gancho: 'Para ficar em silêncio com Jesus, perto como nunca.', cor: '#7a2f2a' },
  'te-deum': { rotulo: 'Para agradecer a Deus', gancho: 'O grande hino de louvor da Igreja, cantado nas horas solenes.', cor: '#4a6b4e' },
  'veni-creator': { nome: 'Veni Creator', rotulo: 'Para começar algo novo', gancho: 'O antigo hino que chama o Espírito Santo sobre cada começo.', cor: '#b6562a' },
  'santo-anjo': { rotulo: 'Ao anjo da guarda', gancho: 'Alguém acompanha você desde o começo da vida.', cor: '#8f6a3a' },
  'sao-miguel': { nome: 'São Miguel Arcanjo', rotulo: 'Nas tentações', gancho: 'Para pedir defesa na hora do combate.', cor: '#b4502f' },
  'salmo-22': { gancho: 'O Bom Pastor conduz, alimenta e acompanha, até no vale da morte.', cor: '#33589a' },
  'salmo-26': { gancho: 'Coragem no meio das ameaças, e um só pedido: morar com Deus.', cor: '#a8622a' },
  'salmo-41': { gancho: 'A sede de quem está longe de Deus e deseja voltar.', cor: '#9a6238' },
  'salmo-50': { gancho: 'Davi pecou, não se desculpou e pediu um coração novo.', cor: '#8f6a1f' },
  'salmo-62': { gancho: 'O salmo da manhã: a alma que acorda com sede de Deus.', cor: '#9c5a55' },
  'salmo-90': { gancho: 'À sombra das asas de Deus, contra todo perigo.', cor: '#b8412c' },
  'salmo-102': { gancho: 'Lembrar um por um os benefícios de Deus, que perdoa e cura.', cor: '#a37a18' },
  'salmo-116': { gancho: 'O menor dos salmos: dois versos, para todos os povos.', cor: '#8c5a3a' },
  'salmo-120': { gancho: 'O canto dos peregrinos: Deus guarda quem caminha.', cor: '#6a5f9c' },
  'salmo-129': { nome: 'Desde o mais profundo', gancho: 'Do fundo da dor até a esperança. A Igreja o reza por quem morreu.', cor: '#4f6f6a' },
}

const hasPage = (id: string): id is PageId => Object.hasOwn(WORDS, id)

const PSALM_TITLE = /^(Salmo \d+ \(\d+\)): (.+)$/

export function prayerPage({ id, titulo }: Pick<Prayer, 'id' | 'titulo'>): PrayerPage | undefined {
  if (!hasPage(id)) return undefined
  const { nome, rotulo, gancho, cor } = WORDS[id]
  const [, number, name] = PSALM_TITLE.exec(titulo) ?? []
  return { nome: nome ?? name ?? titulo, rotulo: rotulo ?? number ?? '', gancho, cor, art: PRAYER_ART[id] }
}

const GUIDED: Readonly<Record<GuidedId, Pick<PrayerPage, 'art' | 'cor'>>> = {
  manha: { art: PRAYER_ART.manha, cor: '#b5792c' },
  noite: { art: PRAYER_ART.noite, cor: '#8a4f34' },
  'virada-do-ano': { art: PRAYER_ART['te-deum'], cor: '#4a6b4e' },
}

const hasGuidedPage = (id: string): id is GuidedId => Object.hasOwn(GUIDED, id)

export const guidedPage = (id: string) => (hasGuidedPage(id) ? GUIDED[id] : undefined)
