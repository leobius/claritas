import type { EncounterStory } from '../types'

export default [
  {
    id: 'sao-pedro-to-rot',
    cenas: [
      {
        rotulo: 'Filho do chefe',
        texto: 'Quando menino, subia nas palmeiras para derrubar cocos para os pobres. No colégio, gostava de brincar e fazia rir os colegas que brigavam, até a raiva passar.',
      },
      {
        rotulo: 'Rakunai, 1933',
        texto: 'Aos 21 anos, formou-se catequista e voltou para a aldeia onde tinha nascido. Três anos depois, casou-se com Paula Ia Varpit. Tiveram três filhos.',
      },
      {
        rotulo: 'Em defesa do casamento',
        texto: 'Para agradar a chefes locais, a ocupação permitiu que um homem tivesse várias esposas. Pedro se opôs abertamente. Foi vigiado, ameaçado e detido mais de uma vez.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Foi morto na prisão em julho de 1945, aos 33 anos. Oitenta anos depois, o papa Leão XIV o declarou santo, o primeiro de Papua-Nova Guiné: um pai de família que ensinava a fé.',
      },
    ],
    gesto: 'Convide alguém da sua casa, ou um amigo, para rezar um Pai-Nosso com você hoje. Um só, sem pressa.',
    frase: { texto: 'Levaram os nossos padres, mas não podem nos proibir de ser católicos.', fonte: 'São Pedro To Rot, ao povo da sua aldeia' },
    laco: { id: null, sentido: 'juntos', texto: 'Ele e Paula, sua esposa, rezavam juntos de manhã e à noite.' },
  },
  {
    id: 'santo-elias',
    cenas: [
      {
        rotulo: 'No tempo do rei Acab',
        texto: 'O rei e a rainha tinham levado a Israel o culto de outro deus, Baal. Elias anunciou uma seca como sinal. Junto a um ribeiro, corvos lhe traziam alimento.',
      },
      {
        rotulo: 'Monte Carmelo',
        texto: 'Diante de todo o povo, o fogo do Senhor desceu sobre o sacrifício. Depois, Elias rezou pela chuva e mandou o ajudante olhar o mar sete vezes, até surgir uma nuvem do tamanho de uma mão.',
      },
      {
        rotulo: 'Debaixo de um arbusto',
        texto: 'Na fuga, cansado, dormiu no deserto. Um anjo o acordou: "Levanta-te e come." Havia ali pão e água, e com aquela força ele seguiu caminho.',
      },
      {
        rotulo: 'Ao lado de Jesus',
        texto: 'Séculos depois, na cena do Evangelho chamada Transfiguração, Elias aparece com Moisés ao lado de Jesus. Os monges do monte Carmelo o tomaram como modelo de oração.',
      },
    ],
    gesto: 'Entre numa Igreja quando ela estiver vazia e fique cinco minutos em silêncio. Não precisa dizer nada. Só escute.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Uma viúva de Sarepta o acolheu em casa durante a seca.' },
  },
  {
    id: 'sao-pantaleao',
    cenas: [
      {
        rotulo: 'O que se sabe',
        texto: 'Por volta do ano 305, na perseguição de Diocleciano, um cristão chamado Pantaleão morreu mártir em Nicomédia. Quase tudo o que se conta além disso é lenda posterior.',
      },
      {
        rotulo: 'O que se conta',
        texto: 'Filho de um pagão rico, teria estudado medicina e chegado a médico do imperador. Quem lhe ensinou a fé, diz o relato, foi um padre chamado Hermolau.',
      },
      {
        rotulo: 'Em Veneza',
        texto: 'O nome Pantaleone era tão comum na cidade que virou personagem de teatro: Pantalone, um velho mercante. Das calças dele veio a palavra pantalona.',
      },
      {
        rotulo: 'Até hoje',
        texto: 'Há Igrejas em sua honra em Constantinopla e em outras cidades. Ele é o padroeiro dos médicos e das parteiras, e muitos doentes recorrem a ele.',
      },
    ],
    gesto: 'Ajude alguém hoje com uma coisa que você sabe fazer bem. Não peça nada em troca, nem comente depois.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Conta a tradição que um padre, Hermolau, lhe ensinou a fé.' },
  },
  {
    id: 'sao-tito-brandsma',
    cenas: [
      {
        rotulo: 'Holanda, 1898',
        texto: 'Chamava-se Anno Sjoerd. Quis ser franciscano, mas não foi aceito, por causa da saúde frágil. Os carmelitas o receberam, e ele tomou o nome do pai: Tito.',
      },
      {
        rotulo: 'Nimega, 1923',
        texto: 'Ajudou a fundar uma universidade católica, foi professor e chegou a reitor. Manso e bom ouvinte, estava sempre disponível para os estudantes.',
      },
      {
        rotulo: 'Janeiro de 1942',
        texto: 'Levou às redações a carta dos bispos contra a propaganda nazista e foi preso. Na cela, sem papel, escreveu a vida de Santa Teresa de Ávila nas entrelinhas de outro livro.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Morreu em Dachau, aos 61 anos. Décadas depois, um padre com câncer avançado fez tratamento e pediu a sua ajuda. A Igreja reconheceu o milagre e, em 2022, declarou Tito santo.',
      },
    ],
    gesto: 'Diga devagar, hoje, só estas palavras da Ave-Maria: "Rogai por nós, pecadores." Já é uma oração.',
    frase: { texto: 'São também filhos do bom Deus.', fonte: 'São Tito Brandsma, sobre os que o maltratavam' },
    laco: { id: 'santa-teresa-de-jesus', sentido: 'ligado', texto: 'Traduziu Santa Teresa de Ávila e, na prisão, escreveu a vida dela.' },
  },
  {
    id: 'santa-filomena',
    cenas: [
      {
        rotulo: 'Roma, 24 de maio de 1802',
        texto: 'Escavadores acharam a tumba nas catacumbas, antigos cemitérios debaixo da terra. Nas placas de terracota havia símbolos cristãos, como a palma. Dentro, os restos de uma moça.',
      },
      {
        rotulo: 'Uma doente em viagem, 1835',
        texto: 'A francesa Paulina Jaricot estava à beira da morte quando foi em peregrinação a Mugnano, perto de Nápoles, para onde tinham levado os restos da moça. Voltou curada.',
      },
      {
        rotulo: 'O que os estudos disseram',
        texto: 'No século XX, concluiu-se que as placas tinham vindo de um túmulo mais antigo. Não se pode garantir que a moça se chamasse Filomena, nem que fosse mártir.',
      },
      {
        rotulo: 'De 1961 até hoje',
        texto: 'Por falta de dados históricos, a Santa Sé, o governo da Igreja, tirou o nome dela do calendário. Não condenou a oração de quem a invoca, e Mugnano ainda recebe peregrinos.',
      },
    ],
    gesto: 'Lembre-se de alguém que já morreu e de quem quase ninguém fala mais. Diga o nome dessa pessoa a Deus e peça paz para ela.',
    frase: null,
    laco: { id: 'cura-d-ars', sentido: 'ligado', texto: 'Quem a chamava de sua santinha era São João Maria Vianney, o Cura d\'Ars.' },
  },
  {
    id: 'sao-tarcisio',
    cenas: [
      {
        rotulo: 'Tempo de perseguição',
        texto: 'O imperador Valeriano perseguia os cristãos. Conta a tradição que era preciso levar a Eucaristia a quem a esperava, e que Tarcísio se ofereceu para ir.',
      },
      {
        rotulo: 'Um poema na pedra',
        texto: 'No século seguinte, o papa Dâmaso mandou gravar versos no túmulo dele, nas catacumbas de São Calisto, em Roma. O que se sabe de Tarcísio vem desse poema.',
      },
      {
        rotulo: 'A idade que falta',
        texto: 'O poema não diz quantos anos ele tinha. A imagem de um menino que levava a comunhão aos presos se espalhou muito depois, com um romance de 1854, e não é comprovada.',
      },
      {
        rotulo: 'Roma, 4 de agosto de 2010',
        texto: 'Mais de cinquenta mil pessoas, a maioria coroinhas, estavam na Praça de São Pedro. O papa Bento XVI, que também tinha sido coroinha, contou a elas a história de Tarcísio.',
      },
    ],
    gesto: 'Entre numa Igreja e procure a luz acesa junto do sacrário, onde fica guardada a Eucaristia. Ajoelhe-se ali um instante, em silêncio.',
    frase: null,
    laco: { id: 'sao-damaso-i', sentido: 'ligado', texto: 'Quem guardou a memória dele, em versos, foi o papa São Dâmaso.' },
  },
  {
    id: 'santa-helena',
    cenas: [
      {
        rotulo: 'Antes do palácio',
        texto: 'Nasceu onde hoje é a Turquia, de origem modesta. Contava-se que tinha trabalhado numa estalagem. Uniu-se a um oficial romano, Constâncio, e tiveram um filho: Constantino.',
      },
      {
        rotulo: 'De 293 a 306',
        texto: 'Constâncio recebeu o título de César e a deixou para casar com uma mulher de família imperial. Anos depois, o filho virou imperador e deu à mãe grandes honras.',
      },
      {
        rotulo: 'Na terra de Jesus',
        texto: 'Dava dinheiro e roupas aos pobres e rezava no meio do povo, vestida com simplicidade. Mandou erguer duas Igrejas: uma em Belém, sobre a gruta, e outra no monte das Oliveiras.',
      },
      {
        rotulo: 'A Cruz, segundo a tradição',
        texto: 'Escritores do fim do século IV contam que ela encontrou a cruz de Cristo. Eusébio, que viveu naquele tempo, não fala disso. É com uma cruz grande que ela aparece até hoje nas pinturas.',
      },
    ],
    gesto: 'Na próxima refeição em casa, ponha a mesa e sirva os outros antes de você. Depois, lave a louça sem ninguém pedir.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'O filho, Constantino, encontrou a fé primeiro. Ela veio depois.' },
  },
  {
    id: 'santa-maria-troncatti',
    cenas: [
      {
        rotulo: 'Varazze, Itália, 1915',
        texto: 'Já era freira e fazia um curso de enfermagem quando a enchente invadiu a casa. Levada pela água sobre uma mesa, prometeu a Nossa Senhora que, se vivesse, seria missionária.',
      },
      {
        rotulo: 'Entre os Shuar',
        texto: 'Partiu para o Equador em 1922 e viveu mais de quarenta anos na floresta. Foi enfermeira e dentista, ajudou a organizar escolas e ajudou famílias em conflito a fazer as pazes.',
      },
      {
        rotulo: '25 de agosto de 1969',
        texto: 'Morreu aos 86 anos, na queda de um avião, logo depois da decolagem. Fazia mais de 46 anos que tinha deixado a Itália.',
      },
      {
        rotulo: 'Uma oficina, 2015',
        texto: 'Juwa Bosco, carpinteiro Shuar, feriu-se gravemente. A família pediu a ajuda de Irmã Maria na oração. Aos poucos, ele voltou a falar e a andar. A Igreja reconheceu um milagre.',
      },
    ],
    gesto: 'Pense numa coisa difícil desta semana. Peça a alguém que reze por você e depois tente, mesmo sem se achar capaz.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Um bispo confiou nela quando ela mesma não se achava capaz.' },
  },
  {
    id: 'sao-raimundo-nonato',
    cenas: [
      {
        rotulo: 'Catalunha, cerca de 1204',
        texto: 'A tradição diz que a mãe morreu no parto e que ele nasceu por cirurgia. Conta-se que o pai o mandou cuidar de uma fazenda antes de deixá-lo ser frade.',
      },
      {
        rotulo: 'Em Argel',
        texto: 'Foi enviado à África do Norte para resgatar prisioneiros. Segundo a tradição da ordem, muitos ganharam a liberdade por meio dele.',
      },
      {
        rotulo: 'O cadeado das pinturas',
        texto: 'Uma lenda diz que lhe fecharam a boca com um cadeado para que parasse de pregar. Os registros antigos não comprovam, mas ele ainda é pintado assim.',
      },
      {
        rotulo: '31 de agosto, no Brasil',
        texto: 'Uma cidade do Piauí leva o nome dele e faz novena e procissão nesse dia. Gestantes e parteiras de muitos lugares pedem a sua proteção.',
      },
    ],
    gesto: 'Reze hoje um Pai-Nosso por alguém que está preso e pela família que espera por essa pessoa.',
    frase: null,
    laco: { id: 'nossa-senhora-das-merces', sentido: 'ligado', texto: 'Ele entrou na ordem dedicada a ela, que libertava cativos.' },
  },
] satisfies readonly EncounterStory[]
