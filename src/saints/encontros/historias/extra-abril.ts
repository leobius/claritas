import type { EncounterStory } from '../types'

export default [
  {
    id: 'sao-francisco-de-paula',
    cenas: [
      {
        rotulo: 'Paola, Itália, 1416',
        texto: 'Os pais, um casal humilde, passaram anos sem filhos. Rezaram a São Francisco de Assis e, quando o menino nasceu, deram a ele o mesmo nome.',
      },
      {
        rotulo: 'Na gruta',
        texto: 'Voltou de uma peregrinação com a família e foi viver numa gruta, em oração. Outros quiseram viver como ele. Assim nasceram os Mínimos, que quer dizer os menores de todos.',
      },
      {
        rotulo: 'Corte da França, 1483',
        texto: 'O rei mandou chamá-lo. Ele recusou e só foi quando o papa ordenou. Alguns zombavam dele na corte. Ficou ao lado do rei doente, que, segundo os cronistas, morreu em paz.',
      },
      {
        rotulo: 'O que ele deixou',
        texto: 'Numa carta, pediu que todos se perdoassem e amassem a paz. Morreu numa Sexta-feira Santa, com mais de noventa anos. No centro do Rio de Janeiro há uma Igreja com o nome dele.',
      },
    ],
    gesto: 'Conte a Deus, em silêncio, uma mágoa que você ainda guarda. Peça ajuda para soltá-la, no seu tempo.',
    frase: { texto: 'Amai a paz, que é o maior tesouro que se pode desejar', fonte: 'Carta de 1486' },
    laco: { id: 'sao-francisco-de-assis', sentido: 'ligado', texto: 'Os pais o pediram a São Francisco de Assis e lhe deram o mesmo nome.' },
  },
  {
    id: 'santo-isidoro',
    cenas: [
      {
        rotulo: 'Criado pelo irmão',
        texto: 'Ficou órfão cedo. Leandro, o irmão mais velho, o educou com exigência, numa casa cheia de livros. Os quatro irmãos daquela família são venerados como santos.',
      },
      {
        rotulo: 'A pedra da fonte',
        texto: 'Conta a tradição que o menino ia mal nos estudos e fugiu da escola. Junto de uma fonte, viu uma pedra escavada pela água, gota a gota. Entendeu e voltou aos livros.',
      },
      {
        rotulo: 'As Etimologias',
        texto: 'Reuniu em vinte livros quase tudo o que se sabia, da gramática à agricultura. Foram lidos durante toda a Idade Média. Hoje há quem o queira como protetor da internet.',
      },
      {
        rotulo: 'Sevilha, 636',
        texto: 'Nos últimos meses, os pobres enchiam a casa dele de manhã à noite, e ele repartiu os seus bens. Recebeu a Comunhão e morreu dias depois. Quem estava ao lado contou tudo numa carta, lida por séculos.',
      },
    ],
    gesto: 'Descubra em que horário há confissão na Igreja mais perto de você. Por hoje, basta saber.',
    frase: {
      texto: 'Assim como se deve amar a Deus com a contemplação, também se deve amar o próximo com a ação',
      fonte: 'Santo Isidoro, citado por Bento XVI',
    },
    laco: { id: null, sentido: 'ajudou', texto: 'Leandro, o irmão mais velho, o educou depois que ficaram órfãos.' },
  },
  {
    id: 'sao-joao-batista-de-la-salle',
    cenas: [
      {
        rotulo: 'Paris e Reims, 1672',
        texto: 'Estudava em Paris para ser padre quando perdeu a mãe e, meses depois, o pai. Tinha vinte anos. Voltou para Reims para cuidar dos irmãos mais novos.',
      },
      {
        rotulo: 'Um passo de cada vez',
        texto: 'Quis ajudar as escolas dos pobres. Deu dinheiro. Depois pôs os professores à sua mesa, depois na sua casa. A família se escandalizou. Ele alugou outra e foi morar com eles.',
      },
      {
        rotulo: 'Na sala de aula',
        texto: 'Juntou os alunos por nível, com a mesma lição para todos, em vez de ensinar um de cada vez. Ensinou a ler em francês, não em latim. E abriu escolas para formar professores.',
      },
      {
        rotulo: 'Três homens, 1691',
        texto: 'Ele e dois companheiros prometeram a Deus manter as escolas, mesmo que restassem só os três e vivessem de esmola. Hoje elas estão em dezenas de países, também no Brasil.',
      },
    ],
    gesto: 'Agradeça a um professor que teve paciência com você. Conte uma coisa que aprendeu com ele.',
    frase: { texto: 'Adoro em todas as coisas a vontade de Deus a meu respeito.', fonte: 'Últimas palavras, 1719' },
    laco: { id: null, sentido: 'ajudou', texto: 'Conheceu Adrien Nyel, que queria abrir escolas para os meninos pobres da cidade.' },
  },
  {
    id: 'santo-estanislau',
    cenas: [
      {
        rotulo: 'Conta a tradição',
        texto: 'Quando os pais morreram, ele deu aos pobres a grande herança que tinha recebido. E só aceitou ser bispo de Cracóvia, em 1072, porque o papa mandou.',
      },
      {
        rotulo: 'O bispo e o rei',
        texto: 'Boleslau II era um rei guerreiro, chamado o Ousado. Os dois entraram em conflito, e a causa exata é discutida até hoje. Pouco depois do crime, uma revolta derrubou o rei.',
      },
      {
        rotulo: 'Assis, 1253',
        texto: 'O papa Inocêncio IV declarou santo o bispo. A Polônia estava dividida, e a devoção a ele se tornou um sinal de unidade para o povo.',
      },
      {
        rotulo: 'Novecentos anos depois',
        texto: 'Em 1979, um papa que tinha sido bispo na mesma cidade falou dele. Para São João Paulo II, a figura de Estanislau lembra que a Igreja deve ser livre diante do poder.',
      },
    ],
    gesto: 'Na Missa deste domingo, reze por alguém que precisa de coragem para dizer a verdade. Pode ser você.',
    frase: null,
    laco: { id: 'sao-joao-paulo-ii', sentido: 'ligado', texto: 'Quase nove séculos depois, São João Paulo II foi bispo na mesma cidade.' },
  },
  {
    id: 'sao-martinho-i',
    cenas: [
      {
        rotulo: 'Roma, 649',
        texto: 'O imperador tinha proibido discutir se Cristo tinha também uma vontade humana. Martinho reuniu pouco mais de cem bispos, e eles responderam que sim.',
      },
      {
        rotulo: 'Junho de 653',
        texto: 'Soldados entraram em Roma e levaram o papa, que estava doente. Depois de uma longa viagem, ele ficou meses preso em Constantinopla, a cidade do imperador.',
      },
      {
        rotulo: 'O julgamento',
        texto: 'Quando trouxeram testemunhas contra ele, pediu ao juiz que não as fizesse jurar, para que não pecassem mentindo. Foi condenado e mandado para o exílio na Crimeia.',
      },
      {
        rotulo: 'Constantinopla, 680',
        texto: 'Na cidade que o tinha condenado, um concílio, reunião de bispos da Igreja, confirmou a fé pela qual ele sofreu. A Igreja não o esqueceu: celebra-o todo ano, em 13 de abril.',
      },
    ],
    gesto: 'Mande uma mensagem a um amigo que sumiu faz tempo. Diga que você não se esqueceu dele.',
    frase: { texto: 'O Senhor está perto. Por que, então, me preocupo?', fonte: 'Carta do exílio' },
    laco: { id: null, sentido: 'juntos', texto: 'Monges ligados a São Máximo, o Confessor, estiveram com ele no concílio.' },
  },
  {
    id: 'santo-anselmo',
    cenas: [
      {
        rotulo: 'Aos quinze anos',
        texto: 'Pediu para ser monge, e o pai não deixou. Quando a mãe morreu, largou os estudos por um tempo. Desentendeu-se com o pai, saiu de casa e atravessou os Alpes, em busca de novas experiências.',
      },
      {
        rotulo: 'Bec, Normandia, 1060',
        texto: 'Chegou a um mosteiro atraído pela fama do mestre Lanfranco. Voltou a estudar, reencontrou a vocação e ficou. Ali escreveu sobre "a fé que busca compreender".',
      },
      {
        rotulo: 'Inglaterra',
        texto: 'Já arcebispo, defendeu a liberdade da Igreja diante de dois reis e foi duas vezes para o exílio. Em 1102, fez proibir um costume daquele tempo: vender pessoas como se fossem animais.',
      },
      {
        rotulo: 'Uma lebre no caminho',
        texto: 'Uma lebre que fugia dos cães se escondeu debaixo do cavalo dele. Anselmo parou e não deixou que a caçassem. Quem conta é Eadmero, o monge que guardou uma cópia da sua história.',
      },
    ],
    gesto: 'Escreva num papel uma pergunta sobre Deus que você nunca fez a ninguém. Leve a um padre, depois da Missa.',
    frase: {
      texto: 'Ensina-me a buscar-te e mostra-te a quem te busca, porque não posso buscar-te se não me ensinas, nem encontrar-te se não te mostras.',
      fonte: 'Proslógio, capítulo 1',
    },
    laco: { id: null, sentido: 'ajudou', texto: 'Com o mestre Lanfranco, voltou a estudar com gosto e reencontrou a vocação.' },
  },
  {
    id: 'santo-adalberto',
    cenas: [
      {
        rotulo: 'Praga, 983',
        texto: 'Foi eleito bispo ainda jovem. O povo tinha sido batizado havia pouco tempo, e ali se vendiam escravos cristãos. Ele não conseguiu mudar a situação e foi embora para Roma.',
      },
      {
        rotulo: 'Na cozinha do mosteiro',
        texto: 'A biografia antiga conta que, já monge, ele levava água para a cozinha. Tropeçava, quebrava as jarras e pedia perdão aos irmãos.',
      },
      {
        rotulo: 'De volta a Praga',
        texto: 'O papa mandou que voltasse, e ele voltou. Conta-se que escondeu num convento uma mulher perseguida e foi ele mesmo ao encontro dos homens armados. Não conseguiu salvá-la, e partiu de novo.',
      },
      {
        rotulo: 'Gniezno, ano 1000',
        texto: 'Foi anunciar o Evangelho aos prussianos, junto ao mar Báltico, e morreu na missão, em 997. Três anos depois, o imperador Otão III, seu amigo, foi em peregrinação ao túmulo dele.',
      },
    ],
    gesto: 'Faça hoje uma tarefa da casa que ninguém gosta de fazer, e não conte que foi você.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'O jovem imperador Otão III era seu amigo e foi rezar no seu túmulo.' },
  },
  {
    id: 'sao-fidelis-de-sigmaringa',
    cenas: [
      {
        rotulo: 'Antes dos tribunais',
        texto: 'Estudou filosofia e direito. Era amável, gostava de música e tocava vários instrumentos. Durante alguns anos, acompanhou jovens nobres em viagens de estudo pela Europa.',
      },
      {
        rotulo: 'Friburgo, 1612',
        texto: 'Largou a profissão e entrou para os Capuchinhos, na mesma cidade em que tinha estudado. O irmão dele já era frade ali. Os bens, deixou para os estudos de jovens pobres.',
      },
      {
        rotulo: 'Entre os soldados',
        texto: 'Já padre, pregava e dirigia conventos na Suíça e na Áustria. Quando uma epidemia atingiu os soldados, cuidou dos doentes.',
      },
      {
        rotulo: 'Seewis, Suíça, 1622',
        texto: 'Foi enviado a uma região em conflito entre católicos e protestantes. Um dia, ao sair de um sermão, foi cercado e morto. Conta um biógrafo que ele pediu a Deus que perdoasse quem o atacava.',
      },
    ],
    gesto: 'Cumpra hoje uma promessa pequena que você fez a alguém e foi deixando para depois.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'O irmão dele já era frade capuchinho quando ele entrou.' },
  },
  {
    id: 'sao-pedro-chanel',
    cenas: [
      {
        rotulo: 'Desde os catorze anos',
        texto: 'Filho de camponeses e pastor de ovelhas, queria ser missionário. Já padre, pediu ao bispo que o enviasse em missão e, em vez disso, recebeu uma paróquia para cuidar.',
      },
      {
        rotulo: 'Fim de 1836',
        texto: 'Tinha entrado na Sociedade de Maria, os maristas, que estava começando. Aos 33 anos, partiu enfim para a Oceania. Só chegou à ilha quase um ano depois.',
      },
      {
        rotulo: 'Futuna, 1837',
        texto: 'O rei os recebeu bem no começo. Mudou quando o próprio filho, Meitala, pediu para ser batizado: teve medo de perder a autoridade.',
      },
      {
        rotulo: '28 de abril de 1841',
        texto: 'Musumusu chegou pedindo que Pedro lhe tratasse uma ferida. Era o chefe do grupo que vinha matá-lo. Conta a tradição da missão que, mais tarde, o próprio Musumusu se converteu.',
      },
    ],
    gesto: 'Faça hoje uma coisa boa por alguém que nunca agradece. Se ninguém notar, está tudo bem.',
    frase: { texto: 'Amar Maria e fazê-la amar', fonte: 'Frase atribuída a ele' },
    laco: { id: 'sao-marcelino-champagnat', sentido: 'ligado', texto: 'O irmão que foi com ele para a ilha vinha da casa de São Marcelino Champagnat.' },
  },
  {
    id: 'sao-luis-de-montfort',
    cenas: [
      {
        rotulo: 'A pé até Roma, 1706',
        texto: 'Seu jeito de pregar, enérgico e pobre, incomodava muitos, e várias dioceses o afastaram. Foi a pé até Roma. O papa o nomeou missionário e o mandou de volta à França.',
      },
      {
        rotulo: 'Dinan, no mesmo ano',
        texto: 'Achou na rua um doente coberto de feridas e o levou nos ombros até a casa dos missionários. "Abram a porta para Jesus Cristo!", disse. Depois o deitou na própria cama.',
      },
      {
        rotulo: 'De paróquia em paróquia',
        texto: 'Ensinava o Rosário e fazia cânticos com melodias de dança conhecidas. Ergueu com o povo um grande calvário, monumento que lembra a cruz. Antes da bênção, as autoridades mandaram demolir a obra.',
      },
      {
        rotulo: 'Duas palavras em latim',
        texto: 'Na consagração a Maria, ele dizia "Totus tuus", todo teu. São João Paulo II, que leu o livro quando era operário, fez dessas palavras o seu lema de papa.',
      },
    ],
    gesto: 'Reze uma Ave-Maria devagar e entregue a Maria um trabalho seu que não deu certo.',
    frase: null,
    laco: { id: 'sao-joao-paulo-ii', sentido: 'recebeu', texto: 'Um livro dele marcou a vida de São João Paulo II, que o leu quando era operário.' },
  },
  {
    id: 'sao-pio-v',
    cenas: [
      {
        rotulo: 'Aos 14 anos',
        texto: 'Antonio era de família pobre e tinha cuidado de ovelhas. Os frades dominicanos o acolheram e lhe deram estudo. Ele entrou para a ordem e recebeu um novo nome, Miguel.',
      },
      {
        rotulo: 'Roma, 1566',
        texto: 'Eleito papa, visitava os doentes nos hospitais e cortou gastos da própria corte. Exigiu também que cada bispo morasse na sua diocese, a região confiada aos seus cuidados.',
      },
      {
        rotulo: 'Inquisidor e papa',
        texto: 'Tinha sido inquisidor. No seu governo, a Inquisição condenou pessoas à morte, e ele expulsou os judeus de quase todas as terras do papa. A Igreja honra a sua vida de fé, não todas as suas decisões.',
      },
      {
        rotulo: 'Outubro de 1571',
        texto: 'Em tempo de guerra, pediu aos fiéis que rezassem o Rosário pela vitória. Depois dela, para agradecer, criou uma festa de Nossa Senhora que a Igreja celebra até hoje: Nossa Senhora do Rosário.',
      },
    ],
    gesto: 'Na próxima Missa, escolha uma oração do padre e escute cada palavra, do começo ao fim.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Os frades dominicanos acolheram o menino pobre e lhe deram estudo.' },
  },
] satisfies readonly EncounterStory[]
