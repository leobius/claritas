import type { Speech } from './types'

const says = (latim: string, portugues: string, nota?: string): Speech => ({ quem: 'sacerdote', latim, portugues, nota })
const answers = (latim: string, portugues: string, nota?: string): Speech => ({ quem: 'resposta', latim, portugues, nota })

const GREETING: readonly Speech[] = [says('Dominus vobiscum.', 'O Senhor esteja convosco.'), answers('Et cum spiritu tuo.', 'E com o teu espírito.')]
const ENDING: readonly Speech[] = [says('Per omnia saecula saeculorum.', 'Por todos os séculos dos séculos.'), answers('Amen.', 'Amém.')]

export const DIALOGUES: Readonly<Record<string, readonly Speech[]>> = {
  'tr-iudica': [says('Introibo ad altare Dei.', 'Subirei ao altar de Deus.'), answers('Ad Deum qui laetificat iuventutem meam.', 'Ao Deus que alegra a minha juventude.')],
  'tr-confiteor': [
    answers('Misereatur tui omnipotens Deus, et dimissis peccatis tuis, perducat te ad vitam aeternam.', 'Deus todo-poderoso tenha misericórdia de ti, perdoe os teus pecados e te conduza à vida eterna.', 'Depois da confissão do sacerdote'),
    says('Amen.', 'Amém.'),
  ],
  'tr-aufer': GREETING,
  'tr-kyrie': [
    { quem: 'alternando', latim: 'Kyrie, eleison.', portugues: 'Senhor, tende piedade de nós.', nota: 'Três vezes' },
    { quem: 'alternando', latim: 'Christe, eleison.', portugues: 'Cristo, tende piedade de nós.', nota: 'Três vezes' },
    { quem: 'alternando', latim: 'Kyrie, eleison.', portugues: 'Senhor, tende piedade de nós.', nota: 'Três vezes' },
  ],
  'tr-coleta': [...GREETING, ...ENDING],
  'tr-epistola': [answers('Deo gratias.', 'Graças a Deus.', 'No fim da leitura')],
  'tr-evangelho': [...GREETING, answers('Gloria tibi, Domine.', 'Glória a vós, Senhor.', 'Quando ele anuncia o Evangelho'), answers('Laus tibi, Christe.', 'Louvor a vós, ó Cristo.', 'No fim')],
  'tr-orate': [
    says('Orate, fratres.', 'Orai, irmãos.'),
    answers(
      'Suscipiat Dominus sacrificium de manibus tuis, ad laudem et gloriam nominis sui, ad utilitatem quoque nostram, totiusque Ecclesiae suae sanctae.',
      'Receba o Senhor de tuas mãos este sacrifício, para louvor e glória do seu nome, para nosso bem e de toda a sua santa Igreja.',
    ),
    ...ENDING,
  ],
  'tr-prefacio': [
    ...GREETING,
    says('Sursum corda.', 'Corações ao alto.'),
    answers('Habemus ad Dominum.', 'O nosso coração está em Deus.'),
    says('Gratias agamus Domino Deo nostro.', 'Demos graças ao Senhor nosso Deus.'),
    answers('Dignum et iustum est.', 'É digno e justo.'),
  ],
  'tr-depois-consagracao': ENDING,
  'tr-pater': [
    says('Et ne nos inducas in tentationem.', 'E não nos deixeis cair em tentação.', 'No fim do Pai-Nosso'),
    answers('Sed libera nos a malo.', 'Mas livrai-nos do mal.'),
    says('Pax Domini sit semper vobiscum.', 'A paz do Senhor esteja sempre convosco.'),
    answers('Et cum spiritu tuo.', 'E com o teu espírito.'),
  ],
  'tr-comunhao': [
    says('Ecce Agnus Dei, ecce qui tollit peccata mundi.', 'Eis o Cordeiro de Deus, eis aquele que tira os pecados do mundo.'),
    answers('Domine, non sum dignus, ut intres sub tectum meum: sed tantum dic verbo, et sanabitur anima mea.', 'Senhor, eu não sou digno de que entreis em minha morada, mas dizei uma só palavra e a minha alma será salva.', 'Três vezes'),
  ],
  'tr-pos-comunhao': [...GREETING, ...ENDING],
  'tr-ite': [
    says('Ite, missa est.', 'Ide, a Missa terminou.'),
    answers('Deo gratias.', 'Graças a Deus.'),
    says('Benedicat vos omnipotens Deus, Pater, et Filius, et Spiritus Sanctus.', 'Abençoe-vos Deus todo-poderoso, Pai e Filho e Espírito Santo.'),
    answers('Amen.', 'Amém.'),
  ],
  'tr-ultimo-evangelho': [...GREETING, answers('Gloria tibi, Domine.', 'Glória a vós, Senhor.', 'Quando ele anuncia o Evangelho'), answers('Deo gratias.', 'Graças a Deus.', 'No fim')],
}
