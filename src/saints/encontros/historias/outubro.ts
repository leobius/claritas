import type { EncounterStory } from '../types'

export default [
  {
    id: 'santa-teresinha',
    cenas: [
      {
        rotulo: 'Noite de Natal, 1886',
        texto: 'Tinha perdido a mãe aos quatro anos e vivia presa às próprias lágrimas. Naquela noite, de repente, ganhou força por dentro. Chamou aquilo de a sua "conversão".',
      },
      {
        rotulo: 'Diante do papa, 1887',
        texto: 'Queria entrar no Carmelo, o convento onde já estavam duas irmãs dela, mas era jovem demais. Numa viagem a Roma, ajoelhou-se diante de Leão XIII e pediu licença.',
      },
      {
        rotulo: 'Sem sair do convento',
        texto: 'Desejava ser missionária. Rezava pelos sacerdotes e trocava cartas com dois missionários. Hoje é padroeira das missões.',
      },
      {
        rotulo: 'Os últimos anos',
        texto: 'Vieram a tuberculose e uma noite escura da fé, que durou até o fim. Morreu aos vinte e quatro anos, dizendo a Deus que o amava. Os seus cadernos viraram um livro lido no mundo todo.',
      },
    ],
    gesto: 'Faça hoje, por amor e sem contar a ninguém, a tarefa da casa de que você menos gosta.',
    frase: { texto: 'Meu Deus, eu vos amo', fonte: 'Últimas palavras, olhando o crucifixo' },
    laco: { id: 'luis-e-zelia-martin', sentido: 'ajudou', texto: 'Os pais dela também são santos: São Luís e Santa Zélia Martin.' },
  },
  {
    id: 'anjos-da-guarda',
    cenas: [
      {
        rotulo: 'No deserto',
        texto: 'O livro do Êxodo guarda uma promessa de Deus ao seu povo: "Eis que envio um anjo diante de ti, para te guardar no caminho".',
      },
      {
        rotulo: 'A viagem de Tobias',
        texto: 'O jovem Tobias partiu numa longa viagem com o seu cachorro e um guia que não dizia quem era. O guia o livrou de perigos. Só no fim contou: era o arcanjo Rafael.',
      },
      {
        rotulo: 'Jesus e os pequeninos',
        texto: 'Jesus pediu que ninguém desprezasse os pequeninos. E deu o motivo: "os seus anjos nos céus veem sempre a face do meu Pai".',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Desde 1670, a festa dos anjos da guarda é de toda a Igreja. E as crianças aprendem cedo a chamar o seu de "meu zeloso guardador".',
      },
    ],
    gesto: 'Reze hoje à noite a oração do Santo Anjo com alguém da sua casa. Pode ser uma criança, ou quem ensinou você a rezar.',
    frase: null,
    laco: { id: 'arcanjos', sentido: 'ligado', texto: 'O companheiro de viagem de Tobias era o arcanjo São Rafael.' },
  },
  {
    id: 'martires-de-cunhau-e-uruacu',
    cenas: [
      {
        rotulo: 'Nordeste, século XVII',
        texto: 'Boa parte da região estava ocupada pela Companhia das Índias Ocidentais, dos Países Baixos. Era tempo de guerra entre portugueses e holandeses, e também de conflito religioso.',
      },
      {
        rotulo: 'Cunhaú, 16 de julho',
        texto: 'O padre André de Soveral, nascido em São Vicente, celebrava a Missa. Depois da consagração, soldados fecharam as portas da capela. Quem estava ali morreu com ele.',
      },
      {
        rotulo: 'Uruaçu, 3 de outubro',
        texto: 'Outro grupo, com o padre Ambrósio Francisco Ferro, foi levado de Natal e morto. Entre eles, Mateus Moreira, que não era padre, morreu louvando Jesus presente na Eucaristia.',
      },
      {
        rotulo: 'Roma, 2017',
        texto: 'O papa Francisco declarou santos os trinta de quem se conhece o nome. Os lugares onde morreram são hoje santuários, e a Igreja no Brasil os celebra em 3 de outubro.',
      },
    ],
    gesto: 'Vá à Missa neste domingo e chegue dez minutos antes. Reze por quem, em algum lugar, não pode ir em paz.',
    frase: { texto: 'Louvado seja o Santíssimo Sacramento', fonte: 'Mateus Moreira, em Uruaçu, 1645, segundo os relatos' },
    laco: { id: null, sentido: 'juntos', texto: 'Padres, homens, mulheres e crianças: ninguém ali estava sozinho na fé.' },
  },
  {
    id: 'sao-francisco-de-assis',
    cenas: [
      {
        rotulo: 'Antes de tudo',
        texto: 'Era alegre, gastador e sonhava ser cavaleiro. Foi preso numa guerra contra a cidade de Perúgia e voltou doente. Aos poucos começou a mudar e a procurar a solidão para rezar.',
      },
      {
        rotulo: 'São Damião',
        texto: 'Numa igrejinha em ruínas, ouviu o crucifixo lhe dizer: "Francisco, vai e repara a minha casa". Ele começou consertando pedras.',
      },
      {
        rotulo: 'Egito, 1219',
        texto: 'Era tempo de guerra. Francisco atravessou as linhas de combate e foi falar de Cristo diante do sultão al-Kamil.',
      },
      {
        rotulo: 'Greccio, Natal de 1223',
        texto: 'Montou um presépio vivo, com boi e burro, para o povo ver com os olhos a pobreza do Menino. Mais tarde, doente e quase cego, ainda compôs o Cântico das Criaturas.',
      },
    ],
    gesto: 'Entre numa Igreja e fique um minuto em silêncio diante do crucifixo. Foi diante de um deles que Francisco ouviu o seu chamado.',
    frase: {
      texto: 'Nós vos adoramos, Santíssimo Senhor Jesus Cristo, aqui e em todas as vossas Igrejas que há no mundo inteiro, e vos bendizemos',
      fonte: 'Testamento de São Francisco',
    },
    laco: { id: 'santa-clara', sentido: 'recebeu', texto: 'Santa Clara o ouviu pregar e, com cerca de 18 anos, foi seguir o mesmo caminho.' },
  },
  {
    id: 'sao-benedito',
    cenas: [
      {
        rotulo: 'Sicília, por volta de 1524',
        texto: 'Os pais eram africanos, levados para lá como escravos. Contam os biógrafos que os senhores prometeram ao pai que o primeiro filho seria livre. E Benedito nasceu livre.',
      },
      {
        rotulo: 'Aos 21 anos',
        texto: 'O eremita Jerônimo Lanza lhe disse que vendesse os bois de que cuidava e fosse viver com ele. Benedito ficou cerca de dezessete anos com aquele grupo, que rezava longe de tudo.',
      },
      {
        rotulo: 'No convento, em Palermo',
        texto: 'Já frade, ainda foi insultado como se insultavam os escravos. Em 1578, os frades escolheram o cozinheiro como superior. Terminado o cargo, ele voltou para as panelas.',
      },
      {
        rotulo: 'No Brasil',
        texto: 'A devoção chegou cedo aqui. Homens negros, escravizados e libertos, viram nele um irmão. Até hoje ele é festejado nas congadas, de norte a sul do país.',
      },
    ],
    gesto: 'Faça hoje a tarefa da cozinha que ninguém quer fazer. Capriche, e não avise que foi você.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'O eremita Jerônimo Lanza o defendeu da zombaria e o chamou para viver com ele.' },
  },
  {
    id: 'santa-faustina',
    cenas: [
      {
        rotulo: 'Aos 18 anos',
        texto: 'Helena, esse era o seu nome, vinha de uma família pobre e trabalhava como empregada. Pediu aos pais para ser freira, e eles não deixaram. Tentou então esquecer o chamado.',
      },
      {
        rotulo: 'Varsóvia',
        texto: 'Num dos conventos, a superiora mandou que ela perguntasse ao Dono da casa se a aceitava. Helena entendeu e foi à capela, falar com Jesus. Ouviu que sim.',
      },
      {
        rotulo: 'O quadro, 1934',
        texto: 'Jesus tinha pedido uma imagem com dois raios, um pálido e um vermelho, saindo do peito. O pintor Eugênio Kazimirowski fez a primeira, com Faustina a orientá-lo.',
      },
      {
        rotulo: 'A festa',
        texto: 'Morreu aos 33 anos, em Cracóvia, com tuberculose. Em 2000, a festa que o Diário pedia passou a ser de toda a Igreja: o Domingo da Divina Misericórdia.',
      },
    ],
    gesto: 'Às três da tarde, a hora em que Cristo morreu, pare um instante e diga baixinho: Jesus, eu confio em vós.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'O padre Miguel Sopoćko a escutou e pediu que ela escrevesse o que vivia.' },
  },
  {
    id: 'nossa-senhora-do-rosario',
    cenas: [
      {
        rotulo: '7 de outubro de 1571',
        texto: 'Em tempo de guerra, o papa São Pio V pediu que o povo rezasse o Rosário. Depois da batalha de Lepanto, no mar da Grécia, criou uma festa de Nossa Senhora.',
      },
      {
        rotulo: 'No Brasil',
        texto: 'Negros escravizados e libertos se uniram em irmandades do Rosário e construíram Igrejas em todo o país. Delas vêm as congadas e as festas do Rosário que existem até hoje.',
      },
      {
        rotulo: 'Fátima, 1917',
        texto: 'Na última aparição, a Senhora disse aos pastorinhos quem era: "a Senhora do Rosário". E pediu que se continuasse a rezar o terço todos os dias.',
      },
      {
        rotulo: 'Roma, 2002',
        texto: 'São João Paulo II escreveu que o Rosário era a sua oração predileta. Tinha sido companhia nas alegrias e nas provações.',
      },
    ],
    gesto: 'Reze hoje dez Ave-Marias, contando nos dedos. Em cada uma, lembre o nome de uma pessoa.',
    frase: null,
    laco: { id: 'sao-bartolo-longo', sentido: 'ligado', texto: 'São Bártolo Longo deixou o ocultismo e foi ensinar o terço a camponeses.' },
  },
  {
    id: 'nossa-senhora-aparecida',
    cenas: [
      {
        rotulo: 'Outubro de 1717',
        texto: 'Domingos, João e Filipe lançavam as redes e não vinha nada. Então João puxou o corpo de uma imagem. Lançou de novo, um pouco abaixo, e veio a cabeça.',
      },
      { rotulo: 'Depois do achado', texto: 'Contam os relatos que, dali em diante, foi tanto peixe que os três tiveram medo de afundar as canoas.' },
      {
        rotulo: 'As correntes de Zacarias',
        texto: 'Conta a tradição que Zacarias, um homem escravizado, preso por correntes, pediu licença para rezar diante da imagem. As correntes se soltaram.',
      },
      {
        rotulo: '1978',
        texto: 'Um rapaz quebrou a imagem em cerca de duzentos pedaços. A artista Maria Helena Chartuni a restaurou, e o povo continua a deixar no Santuário fotografias e objetos em agradecimento.',
      },
    ],
    gesto: 'Procure uma imagem de Nossa Senhora Aparecida, em casa ou numa Igreja. Pare diante dela e reze pela sua família.',
    frase: null,
    laco: { id: 'frei-galvao', sentido: 'ligado', texto: 'Na mesma Guaratinguetá dos pescadores, em 1739, nasceu Frei Galvão.' },
  },
  {
    id: 'santa-teresa-de-jesus',
    cenas: [
      {
        rotulo: 'Ávila, quando menina',
        texto: 'Fugiu de casa com o irmão. Queria dar a vida por Cristo em terras distantes. O tio trouxe os dois de volta.',
      },
      {
        rotulo: 'Ávila, 1562',
        texto: 'Fundou o mosteiro de São José, com poucas monjas e vida pobre. Queria voltar à regra dos primeiros tempos do Carmelo, a sua família de monjas e frades.',
      },
      {
        rotulo: 'Pelas estradas da Espanha',
        texto: 'Vieram outros dezesseis mosteiros. Para fundá-los, Teresa seguia de carroça por estradas difíceis, e muita gente se opunha.',
      },
      {
        rotulo: 'O castelo',
        texto: 'Num dos seus livros, comparou a alma a um castelo com sete moradas. Na do centro, escreveu, habita Deus. Séculos depois, foi a primeira mulher proclamada doutora da Igreja.',
      },
    ],
    gesto: 'Deixe o celular em outro cômodo por cinco minutos e converse com Deus. Teresa escreveu que Ele habita no centro da alma.',
    frase: {
      texto: 'Nada te perturbe, nada te espante. Tudo passa, Deus não muda. A paciência tudo alcança. Quem a Deus tem nada lhe falta: só Deus basta.',
      fonte: 'Poema achado no seu breviário, atribuído a ela pela tradição',
    },
    laco: { id: 'sao-joao-da-cruz', sentido: 'juntos', texto: 'Com São João da Cruz, ela levou a reforma do Carmelo também aos frades.' },
  },
  {
    id: 'santa-edwiges',
    cenas: [
      {
        rotulo: 'O duque da barba',
        texto: 'O marido era Henrique, duque da Silésia. Ganhou o apelido de Barbudo quando deixou crescer a barba como os irmãos dos mosteiros. Juntos, os dois fundaram mosteiros e hospitais.',
      },
      {
        rotulo: 'Os sapatos',
        texto: 'A tradição conta que ela andava descalça. O confessor mandou que usasse sapatos, e Edwiges passou a usá-los do seu jeito: carregados nas mãos.',
      },
      {
        rotulo: 'Luto em casa',
        texto: 'Perdeu vários filhos. Em 1238 morreu o marido. Três anos depois, o filho Henrique morreu numa batalha. Edwiges recebeu a notícia com fé e consolou a nora.',
      },
      {
        rotulo: 'No mosteiro, até 1243',
        texto: 'Viúva, foi morar no mosteiro que tinha fundado. Não fez os votos de freira: quis conservar os bens para continuar a socorrer os pobres. No Brasil, os endividados ainda pedem a sua ajuda.',
      },
    ],
    gesto: 'Perdoe hoje uma dívida pequena: o lanche que você pagou, o livro que não voltou. Diga à pessoa que está tudo certo.',
    frase: null,
    laco: { id: 'santa-isabel-da-hungria', sentido: 'ligado', texto: 'Era tia de Santa Isabel da Hungria, que também serviu os pobres.' },
  },
  {
    id: 'sao-lucas',
    cenas: [
      {
        rotulo: 'A palavra "nós"',
        texto: 'No livro dos Atos dos Apóstolos, quem conta a história começa de repente a dizer "nós". Isso indica que o autor estava ali, viajando com Paulo.',
      },
      {
        rotulo: 'Com Paulo na prisão',
        texto: 'Preso, Paulo escreveu uma das suas últimas cartas. Nela há uma linha curta: "Só Lucas está comigo". O médico tinha ficado.',
      },
      {
        rotulo: 'O retrato de Maria',
        texto: 'Uma tradição diz que ele pintou Nossa Senhora. Não há prova. Mas é por ele que conhecemos a visita do anjo, a visita a Isabel e o Magnificat, o canto dela.',
      },
      {
        rotulo: 'Os dois livros',
        texto: 'Um texto antigo diz que morreu aos oitenta e quatro anos, na Grécia. Ficaram o Evangelho e os Atos dos Apóstolos, dedicados a um certo Teófilo e lidos até hoje.',
      },
    ],
    gesto: 'Abra o Evangelho de Lucas no capítulo 15 e leia a história do filho que voltou para casa. Leva poucos minutos.',
    frase: null,
    laco: { id: 'pedro-e-paulo', sentido: 'juntos', texto: 'Viajou com São Paulo, que o chamava de "médico amado".' },
  },
  {
    id: 'sao-joao-paulo-ii',
    cenas: [
      {
        rotulo: 'Sob a ocupação nazista',
        texto: 'Aos vinte anos, já tinha perdido a mãe, o irmão e o pai. Trabalhou numa pedreira e numa fábrica, fez teatro clandestino e estudou para ser padre num seminário secreto.',
      },
      {
        rotulo: 'Roma, 1978',
        texto: 'Foi o primeiro papa não italiano em mais de quatro séculos. Na Missa em que começou, disse: "Não tenhais medo! Abri, ou melhor, escancarai as portas a Cristo!"',
      },
      {
        rotulo: 'Roma, 13 de maio de 1981',
        texto: 'Foi baleado na Praça de São Pedro e sobreviveu. Visitou o agressor na prisão e o perdoou. A bala, ele levou a Fátima, em gratidão a Nossa Senhora.',
      },
      {
        rotulo: 'No fim da vida',
        texto: 'Doente de Parkinson, continuou a governar a Igreja. Morreu em 2005, na véspera do Domingo da Divina Misericórdia, festa que ele mesmo tinha criado.',
      },
    ],
    gesto: 'Chame um amigo para caminhar ao ar livre, sem celular na mão. No caminho, parem numa Igreja e rezem um Pai-Nosso.',
    frase: { texto: 'Abri, ou melhor, escancarai as portas a Cristo', fonte: 'Missa de início do pontificado, 22 de outubro de 1978' },
    laco: { id: null, sentido: 'ajudou', texto: 'Um alfaiate, Jan Tyranowski, lhe deu a conhecer os escritos de São João da Cruz.' },
  },
  {
    id: 'frei-galvao',
    cenas: [
      {
        rotulo: 'Aos 13 anos',
        texto: 'Deixou Guaratinguetá e foi estudar com os jesuítas na Bahia. Quis ser um deles, mas o pai não deixou: a ordem estava sendo perseguida. Mais tarde, entrou para os franciscanos.',
      },
      {
        rotulo: 'São Paulo, 1774',
        texto: 'Com uma freira, Helena Maria, fundou a casa que hoje é o Mosteiro da Luz. No ano seguinte, o governo a fechou. Dois meses depois, ela reabriu, e a obra continuou.',
      },
      {
        rotulo: 'Um papelzinho',
        texto: 'Conta a tradição que escreveu uma oração a Nossa Senhora num papelzinho, para um jovem doente e uma mulher em parto difícil engolirem. Ficaram bons. As irmãs ainda fazem as pílulas. Não são remédio.',
      },
      {
        rotulo: 'Na mesma cidade',
        texto: 'Morreu em 1822, no mosteiro que ele mesmo desenhou. O prédio continua de pé, o túmulo é visitado, e foi em São Paulo que o papa Bento XVI o declarou santo.',
      },
    ],
    gesto: 'Convide alguém de casa para ir com você à Igreja mais próxima. Vão a pé, se der, e rezem juntos uma Ave-Maria.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'Fundou o mosteiro com uma freira, a irmã Helena Maria do Espírito Santo.' },
  },
  {
    id: 'simao-e-judas',
    cenas: [
      {
        rotulo: 'Dois opostos no grupo',
        texto: 'Simão era chamado de Zelota, talvez pelo zelo que tinha pela Lei. No mesmo grupo estava Mateus, que cobrava impostos, trabalho malvisto. Jesus chamou os dois, e era ele quem os unia.',
      },
      {
        rotulo: 'À mesa com Jesus',
        texto: 'Na Última Ceia, Judas Tadeu quer entender por que Jesus se mostra a eles e não ao mundo. É a única pergunta dele que os Evangelhos guardaram.',
      },
      {
        rotulo: 'Na Pérsia, diz a tradição',
        texto: 'Do que fizeram depois, não há notícias seguras. A tradição conta que os dois pregaram juntos na Pérsia e ali deram a vida pela fé.',
      },
      {
        rotulo: 'São Paulo, todo dia 28',
        texto: 'Diz o povo que, por causa do nome, quase ninguém o procurava. É só uma história. O certo é que hoje multidões vão ao santuário dele. Muita gente lhe pede ajuda para achar emprego.',
      },
    ],
    gesto: 'Entre numa Igreja e faça a Jesus, em silêncio, a pergunta que você guarda há mais tempo. São Judas também fez a dele.',
    frase: { texto: 'Senhor, por que te manifestarás a nós e não ao mundo?', fonte: 'São Judas Tadeu, na Última Ceia (Jo 14,22)' },
    laco: { id: 'sao-joao-evangelista', sentido: 'juntos', texto: 'Foi São João quem guardou, no seu Evangelho, a pergunta de Judas Tadeu.' },
  },
] satisfies readonly EncounterStory[]
