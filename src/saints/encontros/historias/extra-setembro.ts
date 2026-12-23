import type { EncounterStory } from '../types'

export default [
  {
    id: 'sao-gregorio-magno',
    cenas: [
      {
        rotulo: 'Ainda jovem',
        texto: 'Chegou a prefeito, o cargo civil mais alto de Roma. Pouco depois, vendeu os bens da família, transformou a casa do pai em mosteiro e foi viver ali como monge.',
      },
      {
        rotulo: 'Uma carta para a Sicília',
        texto: 'Já papa, mandou socorrer um homem em necessidade. Na mesma carta, reclamou dos animais que lhe enviaram: o cavalo não dava para montar porque era ruim, e os cinco burros, porque eram burros.',
      },
      {
        rotulo: '596',
        texto: 'Enviou à Inglaterra um monge do seu mosteiro, Agostinho, com um grupo de companheiros, para levar o Evangelho aos anglo-saxões.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Morreu em 604. Deixou milhares de cartas e vários livros, e num deles conta a vida de São Bento. O canto gregoriano, um canto antigo da Igreja, leva o seu nome.',
      },
    ],
    gesto: 'Escolha a tarefa de que você anda fugindo e dedique dez minutos a ela hoje. Antes, peça ajuda a Deus.',
    frase: null,
    laco: { id: 'santo-agostinho-de-cantuaria', sentido: 'recebeu', texto: 'O monge que ele mandou à Inglaterra é Santo Agostinho de Cantuária.' },
  },
  {
    id: 'sao-pedro-claver',
    cenas: [
      {
        rotulo: 'Palma de Maiorca',
        texto: 'No colégio, o porteiro era Afonso Rodríguez, um velho jesuíta muito simples. Foi ele quem animou Pedro a partir como missionário para a América.',
      },
      {
        rotulo: 'O dia dos votos',
        texto: 'Quando entregou a vida a Deus de forma definitiva, na Companhia de Jesus, assinou assim: "Pedro Claver, escravo dos negros para sempre".',
      },
      {
        rotulo: 'Depois do porto',
        texto: 'Voltava a visitar os recém-chegados nos depósitos, nas fazendas e nos hospitais. Senhoras ricas pediram que os africanos não entrassem na mesma Missa que elas. Ele continuou ao lado deles a vida toda.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Passou os últimos quatro anos doente, quase abandonado, e morreu em 1654. Mais tarde, ele e o velho porteiro que o animou foram declarados santos no mesmo dia.',
      },
    ],
    gesto: 'Procure alguém que chegou há pouco à sua escola ou à sua rua. Dê as boas-vindas e pergunte se precisa de alguma coisa.',
    frase: { texto: 'Pedro Claver, escravo dos negros para sempre', fonte: 'Assinatura no dia em que fez os votos definitivos' },
    laco: { id: null, sentido: 'ajudou', texto: 'Um velho porteiro, Afonso Rodríguez, o animou a partir para a América.' },
  },
  {
    id: 'santa-vicenta-maria-poloni',
    cenas: [
      {
        rotulo: 'Em casa, em Verona',
        texto: 'Luísa, como se chamava antes dos votos, era a última de doze filhos. Ajudava a mãe em casa, trabalhava na loja do pai e dava apoio na educação dos muitos sobrinhos.',
      },
      { rotulo: '1836', texto: 'Numa grave epidemia de cólera, foi servir no setor onde os doentes ficavam isolados. Arriscava a própria vida.' },
      {
        rotulo: 'O asilo, 1840',
        texto: 'Com três companheiras, mudou-se para o asilo, para cuidar de idosos e de doentes crônicos. Assim nasceu uma nova família de irmãs, que depois acolheu também órfãos.',
      },
      {
        rotulo: 'Chile, 2013',
        texto: 'Uma avó teve uma hemorragia gravíssima numa cirurgia. O neto e muita gente pediram a intercessão de Vicenta Maria. Ela teve alta sem sequelas, e a Igreja reconheceu o milagre.',
      },
    ],
    gesto: 'Pense em alguém com quem você ficou de mal por coisa pequena. Mande hoje um oi, sem cobrar nada.',
    frase: {
      texto: 'Que nenhuma de vós passe uma hora sequer com algum pequeno rancor, mas reconciliai-vos logo',
      fonte: 'Testamento espiritual, às suas irmãs',
    },
    laco: { id: null, sentido: 'ajudou', texto: 'O padre Carlos Steeb a orientava na fé e escreveu as regras das irmãs.' },
  },
  {
    id: 'santissimo-nome-de-maria',
    cenas: [
      {
        rotulo: 'No Evangelho de Lucas',
        texto: 'Lucas a apresenta em poucas palavras: "o nome da virgem era Maria". Em hebraico, Miriam. A irmã de Moisés também se chamava assim.',
      },
      {
        rotulo: 'Cuenca, Espanha, 1513',
        texto: 'Foi nessa cidade espanhola que o nome dela ganhou um dia de festa, com a aprovação de Roma. Aos poucos, outras regiões passaram a celebrá-lo também.',
      },
      {
        rotulo: 'Viena, 1683',
        texto: 'A cidade estava cercada havia dois meses. O rei João Sobieski, da Polônia, confiou a batalha a Nossa Senhora. Viena foi libertada, e o papa, em agradecimento, levou a festa a toda a Igreja.',
      },
      {
        rotulo: '12 de setembro',
        texto: 'A festa saiu do calendário geral em 1969, por parecer repetir a do nascimento de Maria. Em 2002 voltou. A Igreja a celebra poucos dias depois do aniversário dela.',
      },
    ],
    gesto: 'Procure uma Maria que você conhece e diga que hoje se lembrou dela. Depois reze uma Ave-Maria por ela.',
    frase: null,
    laco: { id: 'sao-bernardo', sentido: 'ligado', texto: 'Quem ensinou a olhar a estrela e chamar por Maria foi São Bernardo.' },
  },
  {
    id: 'sao-joao-crisostomo',
    cenas: [
      {
        rotulo: 'Antioquia, século IV',
        texto: 'João perdeu o pai cedo. A mãe, Antusa, tinha ficado viúva aos vinte anos. Não quis se casar de novo e cuidou da educação do filho.',
      },
      {
        rotulo: 'Quase à força, 397',
        texto: 'Levaram-no para Constantinopla e o fizeram bispo da capital do Império. Ele criticou com franqueza a vaidade dos ricos e da corte, e foi mandado para o exílio.',
      },
      {
        rotulo: 'O último caminho, 407',
        texto: 'No segundo exílio, já debilitado, teve de ir a pé até a costa do mar Negro, sob sol e chuva. Suas últimas palavras foram: "Glória a Deus por tudo".',
      },
      {
        rotulo: 'Trinta anos depois',
        texto: 'O filho da imperatriz, agora no trono, mandou trazer de volta os restos mortais de João. Diante deles, pediu perdão pelos pecados dos pais.',
      },
    ],
    gesto: 'Na próxima Missa, escolha uma frase da homilia, a explicação do padre, e tente viver essa frase até o dia seguinte.',
    frase: { texto: 'Queres honrar o corpo de Cristo? Não o desprezes quando o vês nu', fonte: 'São João Crisóstomo, pregando em Antioquia' },
    laco: { id: null, sentido: 'ajudou', texto: 'A mãe, Antusa, viúva aos vinte anos, cuidou da educação dele.' },
  },
  {
    id: 'cornelio-e-cipriano',
    cenas: [
      {
        rotulo: 'Cartago, 250',
        texto: 'O imperador exigiu que todos oferecessem sacrifício aos deuses. Muitos cristãos cederam. Quando a perseguição passou, ficou a pergunta: eles podiam voltar à Igreja?',
      },
      {
        rotulo: 'Roma, 251',
        texto: 'Cornélio foi eleito papa. O padre Novaciano dizia que quem cedeu nunca poderia ser perdoado, e se fez ordenar bispo contra ele. Da África, Cipriano escreveu cartas em apoio ao amigo.',
      },
      {
        rotulo: 'A porta aberta',
        texto: 'Uma reunião da Igreja em Roma confirmou o que os dois defendiam: quem tinha caído podia voltar, depois de mostrar arrependimento.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Cornélio morreu no exílio, em 253. Cipriano, condenado por causa da fé em 258, respondeu: "Graças a Deus". Uma das orações da Missa ainda lembra os dois juntos.',
      },
    ],
    gesto: 'Procure um padre, se você se afastou de Deus. Pode começar dizendo que faz tempo e que quer voltar.',
    frase: null,
    laco: { id: 'sao-fabiano', sentido: 'ligado', texto: 'Cipriano escreveu a Roma em louvor de São Fabiano. Cornélio foi o papa seguinte.' },
  },
  {
    id: 'santa-hildegarda-de-bingen',
    cenas: [
      {
        rotulo: 'A décima filha',
        texto: 'Nasceu numa família nobre. Ainda criança, foi confiada a Jutta, uma mulher que vivia recolhida junto a um mosteiro. Ali cresceu e se tornou monja.',
      },
      {
        rotulo: 'Perto de Bingen, 1150',
        texto: 'Por volta desse ano, fundou o seu próprio mosteiro, e mais tarde outro. Compôs cantos para a oração e um drama inteiro em música.',
      },
      {
        rotulo: 'Viagens pela Alemanha',
        texto: 'Viajou para pregar, coisa rara para uma mulher do seu tempo. Trocava cartas com papas e com o imperador, e dizia a ele o que achava errado.',
      },
      {
        rotulo: 'Oito séculos depois',
        texto: 'Morreu em 1179, no mosteiro que fundou. Em 2012, o papa Bento XVI a proclamou doutora da Igreja: alguém que ainda hoje ensina a fé aos outros.',
      },
    ],
    gesto: 'Escolha uma música que leva você a Deus e escute inteira, sem fazer mais nada. No fim, agradeça em voz baixa.',
    frase: null,
    laco: { id: 'sao-bernardo', sentido: 'ajudou', texto: 'Quando ela temia estar iludida, São Bernardo a tranquilizou.' },
  },
  {
    id: 'sao-roberto-belarmino',
    cenas: [
      {
        rotulo: 'Mondovì, norte da Itália',
        texto: 'Jovem professor, descobriu que teria de ensinar autores gregos. De grego, só sabia o alfabeto. À noite, estudava a lição que ia dar no dia seguinte.',
      },
      {
        rotulo: 'Sete anos em Lovaina',
        texto: 'Pregava em latim aos estudantes, e os sermões atraíam muita gente. Como era baixo, só com o banquinho conseguiam vê-lo bem.',
      },
      {
        rotulo: 'Roma, o livro',
        texto: 'Católicos e protestantes debatiam com dureza. Das suas aulas nasceu um livro que explicava a fé católica com clareza e honestidade. Os próprios adversários respeitavam a obra.',
      },
      {
        rotulo: 'Aos pés de um jovem',
        texto: 'Acompanhou na oração o jovem Luís Gonzaga e estava ao lado dele quando morreu. No testamento, pediu para ser enterrado aos seus pés. Hoje repousa perto dele, em Roma.',
      },
    ],
    gesto: 'Escute até o fim alguém que discorda de você. Antes de responder, diga com suas palavras o que entendeu.',
    frase: null,
    laco: { id: 'sao-luis-gonzaga', sentido: 'recebeu', texto: 'Acompanhou na vida de oração São Luís Gonzaga, que morreu aos 23 anos.' },
  },
  {
    id: 'sao-januario',
    cenas: [
      {
        rotulo: 'Por volta de 305',
        texto: 'Relatos escritos séculos depois contam que Januário foi visitar Sósio, um diácono preso por causa da fé, e acabou preso também. O que se sabe com certeza é que morreu mártir.',
      },
      {
        rotulo: 'Nas catacumbas',
        texto: 'O povo de Nápoles não o esqueceu. Já no século V venerava suas relíquias, o que restou do seu corpo, e há nas catacumbas da cidade uma imagem com o nome dele.',
      },
      {
        rotulo: 'As "tias" na catedral',
        texto: 'Em certos dias, uma substância escura, venerada como o sangue dele, fica líquida. Enquanto esperam, mulheres chamadas de "tias" rezam alto. Se demora, insistem mais.',
      },
      {
        rotulo: 'O que a Igreja diz',
        texto: 'Há registros disso desde 1389. A Igreja permite a devoção e nunca declarou que é milagre. Em 19 de setembro, ela celebra um homem que morreu por Cristo.',
      },
    ],
    gesto: 'Visite um parente ou vizinho que quase não sai de casa. Leve só a sua companhia e fique sem olhar o relógio.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'Sósio, um diácono preso: conta-se que visitá-lo custou a Januário a liberdade.' },
  },
  {
    id: 'andre-kim-e-companheiros',
    cenas: [
      {
        rotulo: 'Nove viagens à China',
        texto: 'Paulo Chong era nobre, mas ia a Pequim disfarçado de criado. Cruzou a fronteira nove vezes, no frio, para pedir ao bispo um padre. Como não vinha nenhum, escreveu ao papa.',
      },
      {
        rotulo: 'Coreia, 1839',
        texto: 'Missionários franceses enfim chegaram. Na perseguição daquele ano, Paulo foi preso. Antes de morrer, escreveu ao governo uma defesa da sua fé.',
      },
      {
        rotulo: 'O primeiro padre, 1845',
        texto: 'André Kim estudou em Macau e foi ordenado em Xangai. Voltou escondido e foi preso ao tentar abrir um caminho pelo mar para outros missionários. Deu a vida aos vinte e cinco anos.',
      },
      {
        rotulo: 'Seul, 1984',
        texto: 'São João Paulo II foi à Coreia e declarou santos 103 mártires. A maioria era de leigos, gente de todas as idades. A fé tinha crescido no país.',
      },
    ],
    gesto: 'Leia com um amigo um trecho curto do Evangelho. Depois, cada um conta que frase ficou na cabeça.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Um cristão, Paulo Yi, ensinou o Pai-Nosso a Agostinho Yu.' },
  },
  {
    id: 'sao-venceslau',
    cenas: [
      { rotulo: 'A avó Ludmila', texto: 'Foi ela quem cuidou da educação do neto. Ensinou-o a ler os salmos, orações antigas da Bíblia.' },
      {
        rotulo: 'No governo, cerca de 924',
        texto: 'Venceslau construiu Igrejas e cuidou de pobres, órfãos e presos. Para garantir a paz, aceitou a autoridade de um rei alemão. Parte da nobreza não gostou.',
      },
      {
        rotulo: 'Depois da morte',
        texto: 'A tradição diz que o irmão se arrependeu. Ele mesmo mandou levar o corpo de Venceslau para a Igreja de São Vito, em Praga, que o duque tinha construído.',
      },
      {
        rotulo: 'Uma lenda de Natal',
        texto: 'Um cântico inglês conta que ele saiu na neve para levar comida e lenha a um pobre. O pajem que o seguia sentia calor ao pisar nas suas pegadas.',
      },
    ],
    gesto: 'Vá à Missa no domingo e reze por alguém da sua família com quem está difícil conversar.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'A avó, Santa Ludmila, educou o neto na fé e o ensinou a ler os salmos.' },
  },
  {
    id: 'lourenco-ruiz-e-companheiros',
    cenas: [
      {
        rotulo: 'Binondo, em Manila',
        texto: 'Filho de pai chinês e mãe filipina, copiava documentos para viver. Fazia parte da confraria do Rosário, um grupo de fiéis unidos por essa oração.',
      },
      {
        rotulo: 'A fuga, 1636',
        texto: 'Foi procurado por uma morte. Talvez só tivesse visto o que aconteceu: até hoje não se sabe bem. Para se salvar, embarcou com missionários que iam ao Japão, onde a fé cristã era proibida.',
      },
      {
        rotulo: 'O medo dos outros',
        texto: 'Dois companheiros de prisão, Vicente e Lázaro, quase desistiram. Logo se animaram um ao outro. Lourenço não foi o único a tremer, nem o único a ficar de pé.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'A Igreja o celebra com outros quinze mártires, a maioria japoneses. Filipinos que trabalham longe do seu país e imigrantes pedem a ajuda dele.',
      },
    ],
    gesto: 'Escreva uma Ave-Maria à mão, com a sua melhor letra. Dê o papel a alguém de quem você gosta.',
    frase: { texto: 'Sou católico e aceito morrer por Deus; se eu tivesse mil vidas, todas as ofereceria a ele', fonte: 'São Lourenço Ruiz, preso no Japão' },
    laco: { id: null, sentido: 'juntos', texto: 'Vicente e Lázaro foram presos com ele e também venceram o medo.' },
  },
] satisfies readonly EncounterStory[]
