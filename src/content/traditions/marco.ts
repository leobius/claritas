import type { Costume } from '../types'
import { type MonthTraditions, cascudo, diretorio } from './fontes'
import {
  guerangerPaixao,
  guerangerPascoa1,
  guerangerQuaresma,
  guerangerSeptuagesima,
  ritualTitulo,
} from './fontes-fev-abr'

const VIA_SACRA: Costume = {
  texto:
    'Toda sexta-feira da Quaresma é, desde a antiguidade, memória da Paixão do Senhor. O exercício mais amado desses dias é a Via-Sacra, que segue Jesus do Getsêmani ao sepulcro e tem catorze estações desde meados do século XVII. São Leonardo de Porto Maurício foi o seu grande propagador.',
  fonte: diretorio('127, 131-133'),
}

const PROCISSAO_DOS_PASSOS: Costume = {
  texto:
    'Uma das procissões mais concorridas da Quaresma no Brasil é a dos Passos. Oito dias antes da Paixão, armam-se nas cidades os passos, pequenos altares com cenas do caminho do Calvário, e as casas enfeitam as janelas com colchas bordadas e flores. A imagem do Senhor carregando a Cruz para diante de cada passo, e depois do último há o encontro com Nossa Senhora da Soledade, chorando com um lencinho na mão, e um sermão. Depois se visitam os sete passos, rezando em cada um um pai-nosso, uma ave-maria e uma salve-rainha.',
  fonte: cascudo('Passo', '586'),
}

const ENCOMENDACAO_DAS_ALMAS: Costume = {
  texto:
    'Até meados do século XIX, nas sextas-feiras da Quaresma, saíam à noite as procissões da encomendação das almas, em sufrágio das almas do purgatório. Homens de cogulas brancas, com lanternas, seguiam uma grande cruz cantando ladainhas e rezando o rosário, e paravam diante dos cruzeiros. As casas ficavam fechadas e de luzes apagadas. O costume veio de Portugal e hoje praticamente desapareceu.',
  fonte: cascudo('Encomendação das Almas', '306-307'),
}

export const QUARESMA_SEXTA: readonly Costume[] = [VIA_SACRA, ENCOMENDACAO_DAS_ALMAS]

export const QUARESMA_DIAS: readonly Costume[] = [PROCISSAO_DOS_PASSOS]

export const MARCO: MonthTraditions = {
  celebracoes: {
    'quarta-feira-de-cinzas': [
      {
        texto:
          'As cinzas que hoje se impõem são feitas dos ramos bentos no Domingo de Ramos do ano anterior. O sacerdote traça com elas uma cruz na testa dos fiéis e repete as palavras de Deus a Adão depois do pecado: "Lembra-te, homem, que és pó e ao pó voltarás".',
        fonte: `${guerangerSeptuagesima('206')}; ${cascudo('Cinza', '230')}`,
      },
      {
        texto:
          'No começo, as cinzas eram só para os penitentes públicos: vestiam-se de saco e recebiam a cinza na cabeça, eram postos para fora da Igreja como Adão expulso do paraíso, e só voltavam na Quinta-feira Santa, para receber a absolvição. A partir do século XI, a cinza passou a ser imposta a todos os fiéis. No século XII o próprio Papa ia descalço da Igreja de Santa Anastácia até Santa Sabina, onde se fazia a estação do dia.',
        fonte: `${guerangerSeptuagesima('204-205')}; ${diretorio('125')}`,
      },
      VIA_SACRA,
      PROCISSAO_DOS_PASSOS,
      ENCOMENDACAO_DAS_ALMAS,
    ],
    'domingo-de-ramos': [
      {
        texto:
          'Os ramos bentos hoje se levam nas mãos durante a procissão e a leitura da Paixão, e depois se guardam em casa como expressão de fé e penhor da proteção de Deus. Onde não há palmeiras nem oliveiras, usam-se ramos de outras árvores, com as mesmas orações.',
        fonte: `${guerangerPaixao('196-197')}; ${ritualTitulo('Titulus IX, caput III', 'De processione in die Palmarum', '313-321')}`,
      },
      {
        texto:
          'Na Idade Média, em muitas Igrejas, o livro dos Evangelhos era levado na procissão de Ramos como imagem do próprio Cristo. Numa parada, o diácono cantava a entrada do Senhor em Jerusalém, a cruz era descoberta, e cada clérigo depositava aos pés dela um pedaço do seu ramo. Em Jerusalém, o guardião franciscano da Terra Santa fazia o caminho de Betfagé até a cidade montado num jumento, cercado de fiéis com palmas.',
        fonte: guerangerPaixao('198-199'),
      },
      {
        texto:
          'No Brasil, com a palha benta do Domingo de Ramos se fazem cruzes que se pregam na porta da casa, e nas trovoadas se queima um pouco dela contra o raio. A Igreja lembra que os ramos se guardam em casa não como amuleto, mas como testemunho da fé em Jesus Cristo, Rei messiânico, e na sua vitória pascal.',
        fonte: `${cascudo('Raio', '661')}; ${cascudo('Cruz', '264')}; ${diretorio('139')}`,
      },
    ],
    'quinta-feira-santa': [
      {
        texto:
          'Na Missa da Ceia do Senhor, os sinos tocam festivamente durante o Glória e depois se calam: o mundo perdeu a sua alegria quando o Salvador sofreu, e os apóstolos, figurados pelos sinos, fugiram e o deixaram. Em lugar deles soa a matraca de madeira, até o Glória da Vigília Pascal.',
        fonte: `${guerangerPaixao('372-373')}; ${cascudo('Matraca', '484')}`,
      },
      {
        texto:
          'Depois do Evangelho, o celebrante cinge-se de uma toalha e lava os pés de doze pobres, que representam os apóstolos, beijando o pé de cada um. Santos reis e rainhas, como São Luís de França e Santa Isabel da Hungria, também lavavam os pés dos pobres neste dia.',
        fonte: guerangerPaixao('395-397'),
      },
      {
        texto:
          'O Papa lavava os pés de treze sacerdotes. Conta-se que São Gregório Magno servia todos os dias à sua mesa doze pobres, e um dia apareceu um décimo terceiro: era um anjo enviado por Deus.',
        fonte: guerangerPaixao('397'),
        lenda: true,
      },
      {
        texto:
          'Terminadas as Vésperas, o altar é despojado das toalhas e dos ornamentos enquanto se reza o salmo 21: "Repartiram entre si as minhas vestes". O altar nu lembra o Senhor despojado e entregue aos inimigos.',
        fonte: guerangerPaixao('391-392'),
      },
      {
        texto:
          'Depois da Missa, os fiéis vão adorar o Santíssimo no altar da reposição, que o povo costuma chamar de sepulcro. A Igreja pede que não tenha forma de túmulo e que a adoração, silenciosa e prolongada, termine sem solenidade à meia-noite.',
        fonte: diretorio('141'),
      },
      {
        texto:
          'Na Quinta-feira Santa ou na manhã da Sexta-feira da Paixão, era costume pedir o jejum: os ricos trocavam bandejas de comida, e os pobres pediam de porta em porta, às vezes em versos, "esmola para o jejum de hoje".',
        fonte: cascudo('Jejum', '401'),
      },
      {
        texto:
          'Nos séculos cristãos, os príncipes abriam as prisões nestes dias. Santo Elói dizia num sermão de Quinta-feira Santa: "Neste dia, em que a Igreja concede indulgência aos penitentes, também os magistrados abrandam a sua severidade; em todo o mundo as prisões se abrem e os senhores perdoam os seus servos".',
        fonte: guerangerPaixao('5-7'),
      },
    ],
    'sexta-feira-santa': [
      {
        texto:
          'A adoração da Cruz começou em Jerusalém no século IV, depois que Santa Helena encontrou o Santo Lenho, e por volta do século VII passou às outras Igrejas. O celebrante descobre a cruz aos poucos cantando "Eis o lenho da Cruz, do qual pendeu a salvação do mundo", e o povo se ajoelha para adorá-la.',
        fonte: guerangerPaixao('486-488'),
      },
      {
        texto:
          'Na Sexta-feira da Paixão sai a procissão do Senhor morto, que no Brasil se chama procissão do Enterro: em silêncio e oração, os fiéis acompanham o corpo de Jesus levado ao sepulcro, com velas nas mãos.',
        fonte: `${diretorio('142-143')}; ${cascudo('Vela', '786')}`,
      },
      {
        texto:
          'Nos primeiros séculos, o costume geral era jejuar desde a tarde da Quinta-feira Santa até a manhã da Páscoa. No Brasil, os católicos jejuavam o traspasso, do meio-dia da Quinta-feira de Endoenças até o romper da Aleluia, e o jejum da Sexta-feira da Paixão sempre foi obrigatório.',
        fonte: `${guerangerPaixao('3')}; ${cascudo('Jejum', '400')}`,
      },
      {
        texto:
          'A piedade popular faz companhia a Nossa Senhora das Dores: no pranto de Maria e na hora da Desolada, que em partes da América Latina se chama El Pésame, os fiéis velam com a Mãe que recebe nos braços o corpo do Filho.',
        fonte: diretorio('145'),
      },
    ],
    'sabado-santo': [
      {
        texto:
          'No Sábado Santo a Igreja se detém junto ao sepulcro do Senhor, em oração e jejum, e espera a ressurreição. A piedade popular contempla Maria, que vela junto ao túmulo e espera com fé a vitória do Filho, como imagem da Igreja.',
        fonte: diretorio('146-147'),
      },
      {
        texto:
          'Na noite da Páscoa se benze o fogo novo, tirado da pedra: a faísca que sai da pedra é o Senhor que ressurge do sepulcro talhado na rocha. Antigamente os fiéis apagavam o fogo das suas casas antes de ir à Igreja e o reacendiam na volta com o fogo bento, símbolo da Ressurreição.',
        fonte: guerangerPaixao('553-554'),
      },
      {
        texto:
          'O círio pascal, grande e sozinho como uma coluna, é símbolo de Cristo: apagado, lembra a coluna de nuvem que guiava Israel; aceso, a coluna de fogo e a glória do Ressuscitado. O diácono, vestido de branco, canta diante dele o Exsultet, o anúncio da Páscoa.',
        fonte: guerangerPaixao('560-561'),
      },
      {
        texto:
          'O Ritual Romano manda que, no Sábado Santo, o pároco visite as casas da paróquia aspergindo-as com a água da fonte batismal. Ao entrar diz "Paz a esta casa", e reza para que Deus mande o seu anjo guardar os que nela moram, como guardou as casas dos hebreus marcadas com o sangue do cordeiro.',
        fonte: ritualTitulo('Titulus VIII, caput V', 'Benedictio domorum in Sabbato Sancto et reliquo Tempore Paschali', '255-256'),
      },
      {
        texto:
          'Pouco antes da meia-noite da Sexta-feira da Paixão para o Sábado de Aleluia, reza-se o rosário das alvíssaras: nos pais-nossos se diz "Alvíssaras, minha Mãe clemente, que vosso Filho ressuscitou inocente!". À meia-noite, oferecido o rosário, pede-se uma graça a Nossa Senhora, que nada recusa nesse dia.',
        fonte: cascudo('Alvíssaras', '44'),
      },
      {
        texto:
          'Quando os sinos anunciam a Aleluia, o povo malha e queima o Judas, boneco de palha ou de pano pendurado em galhos de árvores ou postes. Antes do suplício, alguém lê o testamento do Judas, em versos, cheio de sátiras às pessoas e coisas do lugar.',
        fonte: cascudo('Judas', '416-417'),
      },
      {
        texto:
          'Ao romper do Sábado de Aleluia, gritava-se antigamente pelas ruas: "Aleluia! Aleluia! Carne no prato! Farinha na cuia!", celebrando o fim do jejum.',
        fonte: cascudo('Cuia', '267'),
      },
    ],
    pascoa: [
      {
        texto:
          'Na manhã da Páscoa, em muitos lugares, duas procissões, uma com a imagem de Nossa Senhora das Dores e outra com a do Cristo ressuscitado, se encontram, para mostrar que Maria foi a primeira a participar plenamente do mistério da Ressurreição.',
        fonte: diretorio('149'),
      },
      {
        texto:
          'Como a lei da Quaresma proibia também os ovos, os fiéis pediam à Igreja que benzesse os ovos e o cordeiro da mesa de Páscoa. O Ritual Romano conserva essas bênçãos, que pedem que o alimento seja tomado em ação de graças pela ressurreição do Senhor. O ovo é símbolo da vida.',
        fonte: `${guerangerPascoa1('172-174')}; ${ritualTitulo('Titulus VIII, caput XIII-XIV', 'Benedictio agni; Benedictio ovorum', '264-265')}; ${diretorio('150')}`,
      },
      {
        texto:
          'No Domingo da Páscoa, o pai de família ou outro membro da casa abençoa a refeição festiva com a água pascal trazida da Vigília.',
        fonte: diretorio('150'),
      },
      {
        texto:
          'Ao fim da Vigília ou depois das Vésperas da Páscoa, benzem-se flores e distribuem-se aos fiéis. Algumas são levadas à imagem de Nossa Senhora das Dores, que é coroada enquanto se canta o Regina Caeli: quem acompanhou a Virgem nas dores da Paixão alegra-se agora com ela na Ressurreição.',
        fonte: diretorio('151'),
      },
      {
        texto:
          'O costume de dar ovos na Páscoa vem pelo menos do século XIII, quando os estudantes de Paris cantavam as laudes à porta da catedral e depois recolhiam ovos tingidos de azul ou vermelho para dar aos amigos. Os ovos de Páscoa só chegaram ao Brasil depois de 1920, vindos de Paris.',
        fonte: cascudo('Ovos da Páscoa', '558-559'),
      },
      {
        texto:
          'É no Tempo Pascal que os sacerdotes costumam visitar e abençoar as casas das famílias, ocasião de lembrar a presença de Deus no lar, Igreja doméstica.',
        fonte: diretorio('152'),
      },
    ],
    'divina-misericordia': [
      {
        texto:
          'Ligada à oitava da Páscoa, espalhou-se nos últimos tempos a devoção à Divina Misericórdia, nascida dos escritos de Santa Faustina Kowalska, canonizada em 30 de abril de 2000. O segundo domingo da Páscoa, hoje chamado Domingo da Divina Misericórdia, é o lugar natural dessa devoção.',
        fonte: diretorio('154'),
      },
      {
        texto:
          'Na Igreja antiga, os batizados da noite da Páscoa usavam as vestes brancas durante toda a oitava e as depunham no sábado, véspera deste domingo. O bispo lhes dava então uma imagem do Cordeiro impressa em cera: é a origem dos Agnus Dei, que o Papa benze na quarta-feira da oitava e distribui no sábado, no primeiro ano e depois a cada sete anos do seu pontificado.',
        fonte: guerangerPascoa1('325-326'),
      },
    ],
    'sao-jose': [
      {
        texto:
          'Pelo cômputo de 1947, São José era orago de cento e setenta e uma paróquias no Brasil e dava nome a doze municípios; só perdia para Santo Antônio. O povo o tem por protetor dos lares católicos: dá morte serena aos devotos, e a quem nele crê nunca falta trabalho nem pão.',
        fonte: cascudo('José', '415'),
      },
      {
        texto:
          'O dia de São José é um dos pontos de referência do povo para prever o inverno: se chove pelo São José, o inverno é quase certo. São José seco, nublado ou chuviscando dá ao agricultor os elementos da sua meteorologia tradicional.',
        fonte: cascudo('José', '416'),
      },
      {
        texto:
          'Em várias Igrejas do Brasil, no Maranhão, no Rio Grande do Norte e em Minas Gerais, há imagens de São José de botas de cavaleiro em vez das sandálias: é o São José do Egito, peregrino, protetor dos caminheiros.',
        fonte: cascudo('José', '416'),
      },
      {
        texto:
          'Pela tradição de que morreu assistido por Jesus e Maria, São José é invocado como patrono da boa morte. Desde pelo menos o fim do século XVII, as quartas-feiras lhe são dedicadas, costume de onde nasceu a devoção das sete quartas-feiras; reza-se também o terço das sete dores e alegrias de São José, e a tradição lhe dedica um mês inteiro.',
        fonte: `${diretorio('220, 222-223')}; ${guerangerQuaresma('421')}`,
      },
    ],
    'anunciacao-do-senhor': [
      {
        texto:
          'O Angelus, rezado de manhã, ao meio-dia e ao entardecer, ao som dos sinos, é a forma tradicional com que os fiéis recordam todos os dias a anunciação do anjo Gabriel a Maria.',
        fonte: diretorio('195'),
      },
      {
        texto:
          'A Igreja grega, que não celebra festas de santos nem a Missa nos dias de semana da Quaresma, abre uma exceção para a Anunciação: nesse dia interrompe o jejum, celebra a Missa e os fiéis comungam.',
        fonte: guerangerQuaresma('24-26'),
      },
    ],
  },
  dias: {},
}
