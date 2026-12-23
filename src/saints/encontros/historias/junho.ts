import type { EncounterStory } from '../types'

export default [
  {
    id: 'jose-de-anchieta',
    cenas: [
      {
        rotulo: 'Aos 19 anos',
        texto: 'Sofria de um problema na coluna. Os superiores pensaram que o clima do Brasil lhe faria bem. Em julho de 1553, o jovem jesuíta chegou à Bahia, vindo de Portugal.',
      },
      {
        rotulo: 'São Paulo, 1554',
        texto: 'Subiu a serra e esteve na fundação do colégio de onde nasceu a cidade de São Paulo. Ensinava latim, aprendeu depressa o tupi e escreveu poemas e peças de teatro para ensinar a fé.',
      },
      {
        rotulo: 'Um ofício novo',
        texto: 'Com sapatos de couro não se andava naqueles matos. Ele aprendeu a fazer alpargatas, calçado leve, e fez muitas para os irmãos. Numa carta, brincou que já era "bom mestre".',
      },
      {
        rotulo: 'Espírito Santo, 1597',
        texto: 'Andou longas distâncias a pé, cuidou de doentes e defendeu os indígenas. Quando morreu, foram eles que carregaram o seu corpo por cerca de 80 quilômetros, até Vitória.',
      },
    ],
    gesto: 'Reze uma Ave-Maria de memória enquanto caminha hoje. Se ainda não sabe, peça a alguém que lhe ensine.',
    frase: {
      texto: 'Aprendi cá um ofício, que me ensinou a necessidade, que é fazer alpargatas, e sou já bom mestre',
      fonte: 'Carta aos irmãos doentes de Coimbra, 1555',
    },
    laco: { id: null, sentido: 'juntos', texto: 'O padre Manuel da Nóbrega foi com ele até os tamoios para negociar a paz.' },
  },
  {
    id: 'santo-antonio',
    cenas: [
      {
        rotulo: 'Coimbra, 1220',
        texto: 'Ele se chamava Fernando e estudava a Bíblia num mosteiro. Chegaram à cidade os corpos de cinco franciscanos mortos pela fé no Marrocos. Fernando pediu para entrar na Ordem deles.',
      },
      {
        rotulo: 'A viagem que deu errado',
        texto: 'Com o nome novo de Antônio, partiu para o Marrocos, pronto a dar a vida por Cristo. Ficou gravemente doente. Na volta, uma tempestade levou o navio à Sicília.',
      },
      {
        rotulo: 'A carta de Francisco',
        texto: 'São Francisco lhe escreveu uma carta breve, guardada até hoje. Ele podia ensinar teologia aos frades, "contanto que não se apague o espírito da santa oração".',
      },
      {
        rotulo: 'Pádua, 1231',
        texto: 'Pediu leis mais justas para os pobres endividados. Morreu aos 36 anos, dizendo: "Vejo o meu Senhor". Até hoje, em 13 de junho, o pão de Santo Antônio é distribuído aos pobres.',
      },
    ],
    gesto: 'Lave a louça de hoje sem que ninguém peça. Enquanto lava, diga a Deus uma frase sua, bem curta.',
    frase: { texto: 'Vejo o meu Senhor', fonte: 'Palavras ditas ao morrer, em 1231' },
    laco: { id: 'sao-francisco-de-assis', sentido: 'ajudou', texto: 'São Francisco de Assis confiou nele e lhe escreveu uma carta.' },
  },
  {
    id: 'sao-luis-gonzaga',
    cenas: [
      {
        rotulo: 'Entre os soldados',
        texto: 'O pai o queria militar. Conta a sua biografia que, bem pequeno, ele pegou pólvora e disparou um canhão. Mais tarde, reconhecia que podia ter morrido ali e que Deus o tinha protegido.',
      },
      {
        rotulo: 'O não do pai',
        texto: 'Cresceu nas cortes, entre nobres, e rezava muito. Quis entrar na Companhia de Jesus, e o pai se opôs por anos. Só em 1585 o marquês cedeu.',
      },
      {
        rotulo: 'Roma, aos 17 anos',
        texto: 'Entrou na casa onde os jesuítas começam a formação. Depois estudou no Colégio Romano, e São Roberto Belarmino o orientava na vida com Deus.',
      },
      {
        rotulo: 'Junho de 1591',
        texto: 'Servindo os doentes, pegou a mesma doença. Morreu aos 23 anos, olhando para o crucifixo e dizendo o nome de Jesus. A Igreja o deu aos jovens como protetor.',
      },
    ],
    gesto: 'Telefone para alguém que está doente. Escute sem pressa e, antes de desligar, pergunte o que está faltando.',
    frase: null,
    laco: { id: 'sao-roberto-belarmino', sentido: 'ajudou', texto: 'São Roberto Belarmino o orientava na vida com Deus, em Roma.' },
  },
  {
    id: 'natividade-de-sao-joao-batista',
    cenas: [
      {
        rotulo: 'Antes de nascer',
        texto: 'Maria, grávida de Jesus, foi visitar Isabel. Ao ouvir a saudação dela, João estremeceu de alegria no ventre da mãe.',
      },
      {
        rotulo: 'Um nome na tabuinha',
        texto: 'O pai, Zacarias, tinha duvidado do anjo que anunciou o menino e ficou mudo. Quando a criança nasceu, ele escreveu: "O seu nome é João". E a voz voltou.',
      },
      {
        rotulo: 'No rio Jordão',
        texto: 'João vivia no deserto, vestido de pelos de camelo, e batizava quem queria mudar de vida. Quando Jesus veio, quis impedi-lo: "Eu é que preciso ser batizado por ti".',
      },
      {
        rotulo: 'A verdade até o fim',
        texto: 'Repreendeu Herodes, que vivia com a mulher do irmão, e por isso foi preso e morto. Jesus disse que não surgiu "ninguém maior". No Brasil, o seu nascimento é festejado com fogueira e quadrilha.',
      },
    ],
    gesto: 'Elogie alguém hoje na frente dos outros por uma coisa que essa pessoa fez bem. Não fale da sua parte.',
    frase: { texto: 'É preciso que ele cresça e eu diminua', fonte: 'João 3,30' },
    laco: { id: 'zacarias-e-isabel', sentido: 'juntos', texto: 'Os pais dele também são santos: Zacarias e Isabel.' },
  },
  {
    id: 'imaculado-coracao',
    cenas: [
      {
        rotulo: 'Belém',
        texto: 'Os pastores foram ver o Menino e depois partiram. Maria ficou com tudo aquilo no coração. É a primeira vez que São Lucas conta que ela guardava e meditava.',
      },
      {
        rotulo: 'O anúncio de Simeão',
        texto: 'Simeão disse a Maria que uma espada lhe atravessaria a alma. Algumas imagens mostram essa espada no coração dela, para lembrar as suas dores.',
      },
      {
        rotulo: 'Fátima, junho de 1917',
        texto: 'Lúcia contou que Nossa Senhora lhe disse que Jesus queria "estabelecer no mundo a devoção ao meu Imaculado Coração". Em 1942, o papa Pio XII consagrou o mundo a esse coração.',
      },
      {
        rotulo: '25 de março de 2022',
        texto: 'No mesmo dia, o papa Francisco consagrou a Rússia e a Ucrânia ao Imaculado Coração de Maria. Os dois países foram entregues juntos à mesma Mãe.',
      },
    ],
    gesto: 'Deixe o celular longe por cinco minutos, em silêncio. Lembre algo que você ainda não entende e conte a Deus.',
    frase: null,
    laco: { id: 'sao-joao-eudes', sentido: 'ligado', texto: 'São João Eudes celebrou a primeira festa do Coração de Maria, em 1648.' },
  },
  {
    id: 'pedro-e-paulo',
    cenas: [
      {
        rotulo: 'Cafarnaum',
        texto: 'Simão era pescador quando Jesus o chamou com o irmão, André. Deu a ele o nome de Pedro, "pedra", e disse que sobre aquela pedra edificaria a sua Igreja.',
      },
      {
        rotulo: 'Caminho de Damasco',
        texto: 'Uma luz derrubou Saulo, e ele ouviu: "Saulo, Saulo, por que me persegues?". Foi batizado. É ele que conhecemos como São Paulo.',
      },
      {
        rotulo: 'Por terra e por mar',
        texto: 'Paulo atravessou a Ásia Menor e a Grécia fundando comunidades. As cartas que escreveu a elas estão na Bíblia. Num naufrágio, foi parar na ilha de Malta, onde curou muitos doentes.',
      },
      {
        rotulo: 'Roma, no tempo de Nero',
        texto: 'Os dois morreram na mesma cidade, por causa de Jesus. Sobre o túmulo de cada um há hoje uma basílica. A Igreja os celebra juntos desde o século III.',
      },
    ],
    gesto: 'Procure um padre e peça para se confessar. Se não souber como começar, diga isso a ele.',
    frase: {
      texto: 'Não tenho ouro nem prata, mas o que tenho te dou: em nome de Jesus Cristo, o Nazareno, levanta-te e anda',
      fonte: 'São Pedro, em Atos dos Apóstolos 3,6',
    },
    laco: { id: 'santo-andre', sentido: 'juntos', texto: 'André, irmão de Pedro, foi chamado por Jesus junto com ele.' },
  },
  {
    id: 'tomas-more-e-joao-fisher',
    cenas: [
      {
        rotulo: 'A casa de More',
        texto: 'Advogado e escritor, pai de quatro filhos, More adorava uma piada, até quando o alvo era ele. O amigo Erasmo escreveu que quem quisesse um exemplo perfeito de amizade o acharia nele.',
      },
      {
        rotulo: 'Rochester, desde 1504',
        texto: 'João Fisher era um grande estudioso, ligado à Universidade de Cambridge. Tornou-se bispo da diocese mais pobre do país, viveu ali com simplicidade e pregava sempre.',
      },
      {
        rotulo: 'Torre de Londres',
        texto: 'Na prisão, More escreveu uma oração. Pedia a graça de manter o espírito unido a Deus e de não depender da conversa dos homens.',
      },
      {
        rotulo: 'Londres, 1535',
        texto: 'Fisher morreu primeiro, em 22 de junho. More, em 6 de julho. Segundo um relato da época, disse que morria "bom servidor do rei, mas de Deus primeiro". Os dois foram declarados santos juntos, em 1935.',
      },
    ],
    gesto: 'Hoje, quando for mais fácil concordar só para agradar, diga o que você pensa de verdade. Com calma e sem ofender ninguém.',
    frase: { texto: 'bom servidor do rei, mas de Deus primeiro', fonte: 'São Tomás More, antes de morrer, segundo um relato da época' },
    laco: { id: null, sentido: 'juntos', texto: 'O amigo Erasmo contou numa carta como More vivia, entre piadas e bichos.' },
  },
] satisfies readonly EncounterStory[]
