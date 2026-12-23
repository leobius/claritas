import type { EncounterStory } from '../types'

export default [
  {
    id: 'nossa-senhora-de-guadalupe',
    cenas: [
      {
        rotulo: '9 de dezembro, madrugada',
        texto: 'Um relato antigo, escrito na língua dos astecas, conta que Juan Diego ia a pé para a Missa quando ouviu um canto como de pássaros. Subiu o monte e viu a Senhora.',
      },
      {
        rotulo: 'O tio à morte',
        texto: 'Juan Diego contornou o monte para buscar um padre sem demora. Ela desceu ao seu encontro. Ele perguntou como ela tinha amanhecido, e ela garantiu que o tio já estava curado.',
      },
      {
        rotulo: 'Diante do bispo',
        texto: 'O bispo tinha pedido um sinal. Juan Diego abriu o manto cheio de flores colhidas no inverno. Elas caíram no chão, e no tecido estava a imagem dela. O bispo se ajoelhou e chorou.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Juan Diego foi morar ao lado da capela e contava a quem chegava o que tinha visto. O manto, de um tecido que costuma durar pouco, tem quase quinhentos anos e continua inteiro.',
      },
    ],
    gesto: 'Aceite hoje uma tarefa boa que parece grande demais para você. Antes de começar, reze uma Ave-Maria.',
    frase: {
      texto: 'Não sou eu a fonte da tua alegria? Não estás no regaço do meu manto, no cruzar dos meus braços?',
      fonte: 'Nossa Senhora a Juan Diego, no relato Nican Mopohua',
    },
    laco: { id: 'sao-juan-diego', sentido: 'recebeu', texto: 'O homem que se dizia uma folha também é santo: São Juan Diego.' },
  },
] satisfies readonly EncounterStory[]
