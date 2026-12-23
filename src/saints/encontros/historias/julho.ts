import type { EncounterStory } from '../types'

export default [
  {
    id: 'sao-tome',
    cenas: [
      {
        rotulo: 'Na Última Ceia',
        texto: 'Tomé admitiu que não sabia para onde Jesus ia, e perguntou como conhecer o caminho. Jesus respondeu: "Eu sou o Caminho, a Verdade e a Vida".',
      },
      {
        rotulo: 'Diante das marcas da Cruz',
        texto: 'Jesus lhe disse: "Põe aqui o teu dedo". O Evangelho não conta se ele tocou. São Gregório Magno escreveu que essa dúvida ajudou mais a nossa fé do que a fé dos que creram logo.',
      },
      {
        rotulo: 'Manhã no lago',
        texto: 'Depois disso, Tomé ainda estava com os outros. Foi um dos discípulos que foram pescar no lago de Tiberíades e, de manhã, encontraram Jesus na margem.',
      },
      {
        rotulo: 'Índia, segundo a tradição',
        texto: 'Os cristãos do Kerala, no sul da Índia, guardam a lembrança de que ele chegou ali por volta do ano 52 e deu a vida pela fé. São chamados "cristãos de São Tomé".',
      },
    ],
    gesto: 'Entre numa Igreja, sente-se num banco e conte a Deus uma dúvida sua, com as palavras que tiver.',
    frase: { texto: '"Meu Senhor e meu Deus!"', fonte: 'São Tomé, no Evangelho de São João 20,24-29' },
    laco: { id: 'sao-joao-evangelista', sentido: 'juntos', texto: 'É São João, seu companheiro, quem conta a dúvida e a fé de Tomé.' },
  },
  {
    id: 'sao-bento',
    cenas: [
      {
        rotulo: 'A taça',
        texto: 'Monges de um mosteiro vizinho o quiseram como superior, mas não suportaram a sua disciplina. Conta São Gregório que lhe ofereceram vinho envenenado. Bento fez o sinal da cruz, e a taça se partiu.',
      },
      {
        rotulo: 'À beira de um lago',
        texto: 'Um homem simples limpava o terreno, e o ferro da ferramenta caiu no lago. Conta-se que Bento pôs o cabo na água, o ferro voltou, e ele a devolveu: "Trabalha e não fiques triste".',
      },
      {
        rotulo: 'Monte Cassino, cerca de 529',
        texto: 'Entre Roma e Nápoles, construiu um mosteiro e ali escreveu a Regra, que organiza a vida dos monges: rezar juntos, trabalhar e ler. Nada passa na frente da oração.',
      },
      {
        rotulo: 'Por volta de 547',
        texto: 'Conta São Gregório que ele recebeu a comunhão e morreu de pé, apoiado pelos discípulos, com as mãos erguidas em oração. Mil anos depois, em 1581, os seus monges chegaram ao Brasil.',
      },
    ],
    gesto: 'Coma hoje com alguém que costuma comer sozinho. Antes de começar, agradeça a Deus pela companhia.',
    frase: null,
    laco: { id: 'santa-escolastica', sentido: 'juntos', texto: 'Uma vez por ano, ele e a irmã passavam o dia conversando sobre Deus.' },
  },
  {
    id: 'nossa-senhora-do-carmo',
    cenas: [
      {
        rotulo: 'Muito antes, Elias',
        texto: 'O Monte Carmelo fica junto ao mar, no norte de Israel. Dali o profeta Elias viu subir das águas uma pequena nuvem. Era a chuva que chegava.',
      },
      {
        rotulo: 'Fim do século XII',
        texto: 'Homens que viviam em oração se estabeleceram no monte, perto da fonte de Elias. Construíram uma capela para Maria. Eram os Irmãos da Virgem Maria do Monte Carmelo.',
      },
      {
        rotulo: 'Inglaterra, século XIII',
        texto: 'As guerras os levaram para a Europa. Conta a tradição que Nossa Senhora entregou o escapulário a São Simão Stock, superior deles. Os primeiros relatos vieram mais de cem anos depois.',
      },
      {
        rotulo: 'De Olinda ao Recife',
        texto: 'Os carmelitas chegaram a Olinda em 1580 e espalharam a devoção pelo Brasil. No Recife, a festa de 16 de julho é feriado e reúne multidões na Basílica do Carmo.',
      },
    ],
    gesto: 'Pergunte a um parente mais velho se ele já usou escapulário, e por quê. Depois, rezem juntos uma Ave-Maria.',
    frase: null,
    laco: { id: 'santa-teresinha', sentido: 'ligado', texto: 'Santa Teresinha é uma das filhas desta família, o Carmelo.' },
  },
  {
    id: 'santa-maria-madalena',
    cenas: [
      {
        rotulo: 'Maria, da cidade de Magdala',
        texto: 'Os Evangelhos dizem que Jesus a libertou de sete demônios, número que indica um mal grave. Ela o acompanhava com outras mulheres, que o serviam com os seus bens.',
      },
      { rotulo: 'Junto à Cruz', texto: 'Seguiu Jesus até a Cruz e esteve ali com Maria, a mãe dele. Depois, viu o lugar onde o sepultaram.' },
      {
        rotulo: 'Primeiro dia da semana',
        texto: 'Ao ouvir o próprio nome, respondeu: "Rabûni!", que quer dizer Mestre. Jesus lhe disse: "Vai dizer aos meus irmãos". E ela foi anunciar: "Vi o Senhor!"',
      },
      {
        rotulo: 'Um engano desfeito',
        texto: 'A partir de uma pregação do ano 591, foi confundida no Ocidente com a pecadora que ungiu os pés de Jesus. Hoje a Igreja a festeja como festeja os apóstolos, e a chama "apóstola dos apóstolos".',
      },
    ],
    gesto: 'Chame pelo nome alguém que quase ninguém cumprimenta. Se não souber o nome, pergunte.',
    frase: { texto: '"Vi o Senhor!"', fonte: 'Santa Maria Madalena, no Evangelho de São João 20,11-18' },
    laco: { id: 'sao-joao-evangelista', sentido: 'ligado', texto: 'É São João quem conta, no seu Evangelho, como Jesus a chamou pelo nome.' },
  },
  {
    id: 'sao-tiago',
    cenas: [
      {
        rotulo: 'Na Galileia',
        texto: 'Tiago e João consertavam as redes com o pai, Zebedeu, quando Jesus os chamou. Deixaram o barco e o pai e foram com ele.',
      },
      {
        rotulo: 'O pedido da mãe',
        texto: 'A mãe queria para os dois filhos os primeiros lugares no Reino. Jesus perguntou se podiam beber o cálice que ele ia beber, o da sua morte. Responderam: "Podemos".',
      },
      {
        rotulo: 'Com Pedro e João',
        texto: 'Estava na casa de Jairo quando Jesus ressuscitou a filha dele. Estava no monte da Transfiguração, onde Jesus apareceu em glória, e no Getsêmani, onde ele rezou antes de ser preso.',
      },
      {
        rotulo: 'De Jerusalém a Compostela',
        texto: 'O rei Herodes Agripa mandou matá-lo, por volta do ano 44. Uma tradição antiga diz que o corpo foi levado para a Espanha. Até hoje peregrinos caminham até lá, muitos deles brasileiros.',
      },
    ],
    gesto: 'Convide alguém para ir a pé com você até uma Igreja. Entrem, façam um minuto de silêncio e rezem juntos.',
    frase: null,
    laco: { id: 'sao-joao-evangelista', sentido: 'juntos', texto: 'João, o irmão, consertava as redes ao lado dele quando Jesus chamou os dois.' },
  },
  {
    id: 'joaquim-e-ana',
    cenas: [
      {
        rotulo: 'Um escrito do século II',
        texto: 'Ele conta que Joaquim tinha a oferta recusada no Templo por não ter filhos. Envergonhado, foi para o deserto e rezou quarenta dias. Em casa, Ana também chorava e rezava.',
      },
      {
        rotulo: 'Porta Dourada, Jerusalém',
        texto: 'No mesmo relato, um anjo aparece a cada um e anuncia uma filha. Os dois se encontram à porta da cidade e se abraçam com alegria.',
      },
      {
        rotulo: 'Sete passos',
        texto: 'O escrito conta que, quando Maria tinha seis meses, Ana a pôs no chão para ver se ficava de pé. A menina deu sete passos e voltou para o colo da mãe.',
      },
      {
        rotulo: 'O que é certo',
        texto: 'Os detalhes são tradição. O que a Igreja ensina com certeza é que esse casal educou Maria. Perto da festa deles, em julho, o papa Francisco criou o Dia Mundial dos Avós e dos Idosos.',
      },
    ],
    gesto: 'Procure um avô, uma avó ou outra pessoa idosa que você conhece. Peça que ensine a você uma oração da infância dela.',
    frase: null,
    laco: { id: 'natividade-de-nossa-senhora', sentido: 'recebeu', texto: 'Na casa deles cresceu Maria, e a Igreja festeja o dia em que ela nasceu.' },
  },
  {
    id: 'santo-inacio',
    cenas: [
      {
        rotulo: 'Na longa recuperação',
        texto: 'Notou uma diferença entre os próprios sonhos. Os de glória o deixavam vazio. Os de Deus o deixavam em paz. Foi o começo do seu discernimento: perceber para onde Deus chama.',
      },
      {
        rotulo: 'Montserrat, 1522',
        texto: 'Fez uma vigília diante de Nossa Senhora, deixou ali a espada e trocou as roupas com um mendigo. O homem criado na corte saiu vestido de pobre.',
      },
      {
        rotulo: 'Barcelona, depois dos 30',
        texto: 'Foi aprender gramática, mas os pensamentos sobre Deus não o deixavam decorar nada. Prometeu ao mestre: enquanto houvesse na cidade pão e água para viver, não faltaria às aulas.',
      },
      {
        rotulo: 'De Paris para o mundo',
        texto: 'Em Paris reuniu companheiros, entre eles Francisco Xavier. O grupo se tornou a Companhia de Jesus, os jesuítas. Em 1549, os primeiros já chegavam ao Brasil.',
      },
    ],
    gesto: 'Lembre, antes de dormir, uma coisa de hoje que deixou você vazio e uma que deixou em paz. Conte as duas a Deus.',
    frase: { texto: 'Dai-me o vosso amor e a vossa graça, que isto me basta.', fonte: 'Exercícios Espirituais, n. 234' },
    laco: { id: 'sao-francisco-xavier', sentido: 'recebeu', texto: 'Inácio custou a conquistar um estudante em Paris: Francisco Xavier.' },
  },
  {
    id: 'sao-camilo-de-lelis',
    cenas: [
      {
        rotulo: 'Soldado como o pai',
        texto: 'A mãe morreu quando ele era menino. Seguiu o pai na vida militar. Uma ferida na perna o levou a um hospital de Roma, onde trabalhou como servente, até ser mandado embora por causa do jogo.',
      },
      {
        rotulo: 'Manfredonia, 1575',
        texto: 'Foi ser peão na obra de um convento. Levava pedras no lombo de burros, e as crianças da rua riam dele. Em 2 de fevereiro, depois de ouvir um frade, converteu-se.',
      },
      {
        rotulo: 'De volta ao hospital',
        texto: 'Tentou ser frade, mas a ferida voltou e ele foi recusado. Virou enfermeiro no hospital que o tinha mandado embora. Indignado com o descaso, reuniu companheiros para servir os doentes com amor.',
      },
      {
        rotulo: 'Uma cruz vermelha',
        texto: 'Já padre, fundou os Ministros dos Enfermos. Levavam uma cruz vermelha no hábito e prometiam servir os doentes mesmo com risco de vida, inclusive nas epidemias. Hoje há hospitais com o nome dele no Brasil.',
      },
    ],
    gesto: 'Escreva a alguém que está doente, ou a quem cuida dele. Pergunte como foi o dia e leia a resposta com calma.',
    frase: null,
    laco: { id: 'sao-filipe-neri', sentido: 'ajudou', texto: 'Quem ouvia as confissões de Camilo era outro santo: Filipe Néri.' },
  },
  {
    id: 'sao-charbel',
    cenas: [
      {
        rotulo: 'Nas montanhas do Líbano',
        texto: 'Youssef nasceu numa família camponesa e perdeu o pai aos três anos. Enquanto o rebanho pastava, ele entrava numa gruta para rezar diante de uma imagem de Nossa Senhora.',
      },
      {
        rotulo: 'Aos 23 anos',
        texto: 'Deixou a família às escondidas e entrou num mosteiro dedicado a Nossa Senhora. Ali recebeu outro nome, Charbel, o de um mártir, um cristão morto pela fé.',
      },
      {
        rotulo: 'Os últimos 23 anos',
        texto: 'Já padre, viveu dezesseis anos no mosteiro, em Annaya. Em 1875 foi para uma casa afastada, ali perto. Trabalhava a terra, guardava silêncio e celebrava a Missa com grande recolhimento.',
      },
      {
        rotulo: 'Véspera de Natal, 1898',
        texto: 'Passou mal durante a Missa e morreu dias depois, na véspera do Natal. Hoje, cristãos e muçulmanos visitam o seu túmulo. No dia 22 de cada mês, chegam milhares de peregrinos.',
      },
    ],
    gesto: 'Deixe o celular em outro cômodo e fique dez minutos em silêncio. Se quiser, comece dizendo a Deus: estou aqui.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Um dos seus professores, o padre Nimatullah Al-Hardini, também é santo.' },
  },
  {
    id: 'sao-cristovao',
    cenas: [
      {
        rotulo: 'A busca, na lenda',
        texto: 'Serviu um rei, mas viu que ele temia o diabo. Serviu o diabo, mas viu que este fugia da cruz. Foi então procurar Cristo.',
      },
      {
        rotulo: 'À beira do rio, na lenda',
        texto: 'Um eremita, homem que vivia retirado para rezar, lhe ensinou como servir a Cristo: carregando viajantes de uma margem à outra de um rio perigoso.',
      },
      {
        rotulo: 'O menino pesado',
        texto: 'Certa noite, conta a lenda, levou um menino que pesava cada vez mais. Na margem, disse que parecia ter carregado o mundo. O menino respondeu que ele tinha carregado também quem criou o mundo.',
      },
      {
        rotulo: 'O que se sabe',
        texto: 'No século V, já havia uma Igreja dedicada a ele. Quase nada se sabe da sua vida, mas ele continua santo. No Brasil, em 25 de julho, muitas paróquias abençoam carros, caminhões e motos.',
      },
    ],
    gesto: 'Carregue hoje um peso que é de outra pessoa: as compras, uma mochila, a louça da noite. Faça sem anunciar.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Na lenda, foi um eremita quem lhe mostrou como servir a Cristo.' },
  },
] satisfies readonly EncounterStory[]
