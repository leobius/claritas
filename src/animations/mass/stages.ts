import type { MoveName } from './moves'

export type PewPosture = 'de pé' | 'sentado' | 'de joelhos'
export type Spot = 'altar' | 'cadeira' | 'ambao'
export type FaithfulGesture = 'cruz' | 'peito' | 'evangelho' | 'inclina' | 'paz'
export type Gesture =
  | 'juntas'
  | 'beijo'
  | 'saudacao'
  | 'orans'
  | 'leitura'
  | 'pregacao'
  | 'oferta'
  | 'epiclese'
  | 'elevacao'
  | 'calice'
  | 'doxologia'
  | 'fracao'
  | 'ostensao'
  | 'bencao'
  | 'sentado'
  | 'procissao'
  | 'chegada'
  | 'saida'

export interface Cut {
  readonly plano: MoveName
  readonly segundos: number
  readonly gesto?: Gesture
  readonly texto?: string
}

export interface MassStage {
  readonly id: string
  readonly nome: string
  readonly postura: PewPosture
  readonly acao: string
  readonly spot: Spot
  readonly cortes: readonly Cut[]
  readonly leitor?: boolean
  readonly fiel?: FaithfulGesture
  readonly ofertas?: boolean
  readonly comunhao?: boolean
}

type Extra = Partial<Pick<MassStage, 'leitor' | 'fiel' | 'ofertas' | 'comunhao'>>

const cut = (plano: MoveName, segundos: number, gesto?: Gesture, texto?: string): Cut => ({ plano, segundos, ...(gesto ? { gesto } : {}), ...(texto ? { texto } : {}) })

const stage = (id: string, nome: string, postura: PewPosture, acao: string, spot: Spot, cortes: readonly Cut[], extra: Extra = {}): MassStage => ({ id, nome, postura, acao, spot, cortes, ...extra })

export const STAGES: readonly MassStage[] = [
  stage('entrada', 'Procissão de entrada', 'de pé', 'O sacerdote chega ao altar, faz reverência e o beija', 'altar', [cut('procissao', 7.4, 'procissao', 'De pé, a assembleia acolhe a procissão'), cut('chegada', 4.2, 'chegada'), cut('altar', 4.8, 'beijo')]),
  stage('sinal-da-cruz-e-saudacao', 'Sinal da cruz e saudação', 'de pé', '“O Senhor esteja convosco.” — “Ele está no meio de nós.”', 'cadeira', [cut('rosto', 6, 'juntas', 'Em nome do Pai, e do Filho e do Espírito Santo'), cut('cadeira', 4.8, 'saudacao')], { fiel: 'cruz' }),
  stage('ato-penitencial', 'Ato penitencial', 'de pé', 'Reconhecemos os nossos pecados diante de Deus', 'cadeira', [cut('banco', 5.6, 'juntas', 'Bate-se no peito: “por minha culpa…”'), cut('cadeiraPerto', 4, 'juntas')], { fiel: 'peito' }),
  stage('kyrie', 'Kyrie', 'de pé', 'Kyrie, eleison. Christe, eleison. Kyrie, eleison.', 'cadeira', [cut('nave', 6, 'juntas')]),
  stage('gloria', 'Glória', 'de pé', 'Glória a Deus nas alturas, e paz na terra aos homens', 'cadeira', [cut('abobada', 7, 'juntas')]),
  stage('coleta', 'Oração do dia', 'de pé', '“Oremos.” O sacerdote reza de braços abertos', 'cadeira', [cut('cadeira', 6.4, 'orans')]),
  stage('primeira-leitura', 'Primeira leitura', 'sentado', 'Um leitor proclama a Palavra no ambão', 'cadeira', [cut('povo', 3.6, 'sentado', 'Todos se sentam para escutar'), cut('ambao', 5, 'sentado')], { leitor: true }),
  stage('salmo', 'Salmo responsorial', 'sentado', 'O salmista canta; o povo responde com o refrão', 'cadeira', [cut('ambaoPovo', 6.4, 'sentado')], { leitor: true }),
  stage('segunda-leitura', 'Segunda leitura', 'sentado', '“Palavra do Senhor.” — “Graças a Deus.”', 'cadeira', [cut('ambaoPerto', 5.8, 'sentado')], { leitor: true }),
  stage('aclamacao', 'Aclamação ao Evangelho', 'de pé', 'Aleluia! O sacerdote vai ao ambão', 'ambao', [cut('povo', 3.6, 'juntas', 'Aleluia! Todos se levantam'), cut('ambao', 3.8, 'juntas')]),
  stage('evangelho', 'Evangelho', 'de pé', 'Pequenas cruzes na testa, nos lábios e no peito', 'ambao', [cut('rosto', 5.6, 'leitura'), cut('ambao', 5, 'leitura', '“Palavra da Salvação.” — “Glória a vós, Senhor.”')], { fiel: 'evangelho' }),
  stage('homilia', 'Homilia', 'sentado', 'O sacerdote explica as leituras', 'ambao', [cut('ambaoPovo', 4.4, 'pregacao'), cut('ambaoPerto', 4.6, 'pregacao')]),
  stage('credo', 'Creio', 'de pé', 'A fé da Igreja, em voz alta', 'cadeira', [cut('banco', 5.4, 'juntas', 'Inclinamo-nos no “e se encarnou”'), cut('vitrais', 4.6, 'juntas')], { fiel: 'inclina' }),
  stage('oracao-dos-fieis', 'Oração dos fiéis', 'de pé', 'Preces pela Igreja, pelo mundo e pelos que sofrem', 'cadeira', [cut('nave', 3.6, 'juntas'), cut('ambao', 4.8, 'juntas')], { leitor: true }),
  stage('apresentacao-das-oferendas', 'Apresentação das oferendas', 'sentado', 'O sacerdote apresenta o pão e o vinho no altar', 'altar', [cut('procissao', 6.6, 'juntas', 'O pão e o vinho são levados ao altar'), cut('altarPerto', 5, 'oferta')], { ofertas: true }),
  stage('oracao-sobre-as-oferendas', 'Oração sobre as oferendas', 'de pé', '“Orai, irmãos…” Todos se levantam', 'altar', [cut('altarLado', 6.4, 'saudacao')]),
  stage('prefacio', 'Prefácio', 'de pé', '“Corações ao alto!” — “O nosso coração está em Deus.”', 'altar', [cut('altar', 6.4, 'orans')]),
  stage('santo', 'Santo', 'de pé', 'Santo, Santo, Santo, Senhor Deus do universo', 'altar', [cut('abobada', 6.8, 'juntas')]),
  stage('oracao-eucaristica', 'Oração Eucarística', 'de joelhos', 'O sacerdote estende as mãos sobre as oferendas', 'altar', [cut('povo', 3.8, 'juntas', 'Todos se ajoelham'), cut('altarPerto', 5.4, 'epiclese')]),
  stage('consagracao', 'Consagração', 'de joelhos', '“Isto é o meu Corpo.” O sacerdote eleva a Hóstia', 'altar', [cut('elevacao', 7, 'elevacao'), cut('atras', 6.6, 'calice', '“Este é o cálice do meu Sangue.” O sacerdote eleva o cálice')]),
  stage('doxologia', 'Doxologia final', 'de pé', 'Por Cristo, com Cristo, em Cristo… — Amém!', 'altar', [cut('altar', 6, 'doxologia')]),
  stage('pai-nosso', 'Pai-Nosso', 'de pé', 'Pai nosso, que estais nos céus…', 'altar', [cut('atras', 6.4, 'orans')]),
  stage('paz', 'Rito da paz', 'de pé', '“A paz do Senhor esteja sempre convosco.”', 'altar', [cut('altar', 3.8, 'saudacao'), cut('banco', 5, 'juntas', 'Uma saudação simples a quem está ao lado')], { fiel: 'paz' }),
  stage('cordeiro-de-deus', 'Cordeiro de Deus', 'de pé', 'O sacerdote parte a Hóstia enquanto se canta o Agnus Dei', 'altar', [cut('altarPerto', 6, 'fracao')]),
  stage('eis-o-cordeiro', 'Eis o Cordeiro de Deus', 'de joelhos', '“Senhor, eu não sou digno…”', 'altar', [cut('recolhimento', 3.8, 'juntas', 'Todos se ajoelham'), cut('elevacao', 5.2, 'ostensao')]),
  stage('comunhao', 'Comunhão', 'de joelhos', '“O Corpo de Cristo.” — “Amém.”', 'altar', [], { comunhao: true }),
  stage('acao-de-gracas', 'Ação de graças', 'de joelhos', 'Em silêncio, agradeça a Jesus que veio até você', 'cadeira', [cut('recolhimento', 5, 'sentado'), cut('sacrario', 5.4, 'sentado')]),
  stage('oracao-depois-da-comunhao', 'Oração depois da comunhão', 'de pé', '“Oremos.” A última oração', 'cadeira', [cut('nave', 3, 'juntas'), cut('cadeira', 4.4, 'orans')]),
  stage('bencao', 'Bênção', 'de pé', 'O sacerdote abençoa: em nome do Pai, e do Filho e do Espírito Santo', 'altar', [cut('altarLado', 6, 'bencao'), cut('rosto', 5.4, 'juntas', 'Fazemos o sinal da cruz')], { fiel: 'cruz' }),
  stage('despedida', 'Despedida', 'de pé', '“Ide em paz.” — “Graças a Deus.”', 'altar', [cut('altar', 4.4, 'beijo', 'O sacerdote beija o altar'), cut('saida', 7, 'saida')]),
]
