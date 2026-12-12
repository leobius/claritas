export interface ConfessionStep {
  readonly titulo: string
  readonly texto: string
  readonly dizer?: string
}

export const EXAME: readonly { readonly mandamento: string; readonly perguntas: string }[] = [
  { mandamento: 'Amar a Deus sobre todas as coisas', perguntas: 'Deixei de rezar? Duvidei da fé por descuido? Recorri a horóscopo, simpatias ou superstições?' },
  { mandamento: 'Não tomar o santo nome de Deus em vão', perguntas: 'Usei o nome de Deus, de Nossa Senhora ou dos santos com desrespeito? Jurei em falso?' },
  { mandamento: 'Guardar domingos e festas', perguntas: 'Faltei à Missa no domingo ou num dia santo de guarda sem motivo grave? Trabalhei sem necessidade no domingo?' },
  { mandamento: 'Honrar pai e mãe', perguntas: 'Desrespeitei ou abandonei os meus pais? Descuidei da família ou dos deveres de estado?' },
  { mandamento: 'Não matar', perguntas: 'Guardei ódio ou desejo de vingança? Feri alguém com palavras ou atos? Pus a minha vida ou a dos outros em risco?' },
  { mandamento: 'Não pecar contra a castidade', perguntas: 'Consenti em pensamentos, olhares, conversas ou atos impuros? Vi pornografia?' },
  { mandamento: 'Não furtar', perguntas: 'Peguei o que não era meu? Fui desonesto no trabalho ou nos negócios? Devolvi o que devia?' },
  { mandamento: 'Não levantar falso testemunho', perguntas: 'Menti? Falei mal dos outros, espalhei fofocas ou julguei sem motivo?' },
  { mandamento: 'Não desejar a mulher do próximo', perguntas: 'Alimentei desejos por quem não é meu cônjuge? Desrespeitei a fidelidade?' },
  { mandamento: 'Não cobiçar as coisas alheias', perguntas: 'Tive inveja? Fui apegado ao dinheiro e às coisas, a ponto de esquecer os pobres?' },
]

export const CONFESSION_STEPS: readonly ConfessionStep[] = [
  {
    titulo: 'Antes: o exame de consciência',
    texto: 'Em silêncio, peça luz ao Espírito Santo e repasse a vida desde a última confissão. Os mandamentos ajudam; veja as perguntas abaixo. Para os pecados graves, procure lembrar quais foram e quantas vezes, mais ou menos.',
  },
  {
    titulo: 'Arrependa-se',
    texto: 'O mais importante não é a lista, é o coração: a dor de ter ofendido a Deus e o propósito sincero de não voltar a pecar.',
  },
  {
    titulo: 'Comece',
    texto: 'Ajoelhe-se, ou sente-se diante do padre, e faça o sinal da cruz. Diga há quanto tempo foi a última confissão.',
    dizer: '"Abençoe-me, padre, porque pequei. A minha última confissão foi há…"',
  },
  {
    titulo: 'Diga os pecados',
    texto: 'Com simplicidade e sem rodeios, começando pelos mais graves. Não é preciso contar histórias nem falar dos pecados dos outros. Se não souber como dizer algo, peça ajuda ao padre: ele está ali para isso.',
    dizer: '"Destes e de todos os pecados da minha vida, peço perdão a Deus."',
  },
  {
    titulo: 'Ouça o conselho e a penitência',
    texto: 'O padre pode dar um conselho e indica uma penitência, normalmente uma oração ou uma boa obra.',
  },
  {
    titulo: 'Reze o ato de contrição',
    texto: 'Quando o padre pedir, reze o ato de contrição, com as palavras decoradas ou com as suas.',
  },
  {
    titulo: 'Receba a absolvição',
    texto: 'O padre estende a mão sobre você e diz a fórmula da absolvição, que termina com o sinal da cruz. Responda "Amém". Nesse momento os seus pecados estão perdoados.',
    dizer: '"…E eu te absolvo dos teus pecados, em nome do Pai, e do Filho e do Espírito Santo." — "Amém."',
  },
  {
    titulo: 'Agradeça e cumpra a penitência',
    texto: 'O padre pode despedir você com "Dai graças ao Senhor, porque Ele é bom", e a resposta é "Porque a sua misericórdia é eterna". Depois, cumpra a penitência o quanto antes e agradeça a Deus.',
  },
]

export const CONFESSION_SOURCE =
  'Catecismo da Igreja Católica, nn. 1450 a 1460; Código de Direito Canônico, cân. 988 e 989; Ritual da Penitência, nn. 41 a 47. O exame de consciência é um roteiro nosso, a partir dos dez mandamentos.'

export const CONFESSION_NOTES: readonly string[] = [
  'O padre nunca pode revelar nada do que ouviu na confissão: o sigilo é absoluto.',
  'Se esquecer um pecado sem querer, ele também foi perdoado; conte-o na próxima confissão se for grave.',
  'Procure os horários de confissão na sua paróquia, ou peça ao padre um horário.',
]
