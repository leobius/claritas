import type { CardContent } from '../types'

export const LENT_AFTER_ASHES: Readonly<Record<number, CardContent>> = {
  4: {
    titulo: 'A cruz de cada dia',
    texto:
      'Jesus anuncia que vai sofrer, morrer e ressuscitar, e chama quem quiser segui-lo a tomar a própria cruz "cada dia" (Lc 9,22-25). A cruz diária é feita do que já existe: o trabalho, a paciência, o cuidado com os outros. Desde ontem o Aleluia não se canta na Missa; a Igreja guarda essa palavra de festa para a noite da Páscoa.',
    paraViverHoje: 'Escolher uma tarefa que costuma ser adiada, ou feita de má vontade, e oferecê-la a Deus.',
  },
  5: {
    titulo: 'Quando o noivo for tirado',
    texto:
      'Perguntam a Jesus por que os seus discípulos não jejuam. Ele responde que ninguém jejua com o noivo presente; quando lhes for tirado, jejuarão (Mt 9,14-15). O jejum cristão nasce dessa saudade. Jejuar, na lei da Igreja, é fazer uma só refeição completa no dia; isso obriga, dos 18 aos 59 anos, na Quarta-feira de Cinzas e na Sexta-feira Santa.',
    paraViverHoje: 'Simplificar uma refeição de hoje, se a saúde permitir, e usar o tempo ganho para rezar.',
  },
  6: {
    titulo: 'O chamado de Levi',
    texto:
      'Levi, que a tradição identifica com São Mateus, cobrava impostos e era malvisto por isso. Jesus passa, diz "Segue-me" e vai comer na casa dele com outros cobradores (Lc 5,27-32). Aos que se escandalizam, lembra que o médico existe para os doentes. Com essa confiança se começa a Quaresma: ninguém precisa estar em ordem para ser chamado.',
    paraViverHoje: 'Convidar para a Missa de amanhã alguém que se julga longe demais da Igreja.',
  },
}

export const LENT_SUNDAYS: Readonly<Record<number, CardContent>> = {
  1: {
    titulo: 'Quarenta dias no deserto',
    texto:
      'Depois do batismo, Jesus passa quarenta dias no deserto e é tentado; a cada ano se lê essa cena num evangelista, Mateus, Marcos ou Lucas. Quaresma vem do latim quadragesima, "quadragésima". Da Quarta-feira de Cinzas ao Sábado Santo são quarenta dias sem contar os domingos, porque todo domingo já celebra a Ressurreição.',
    paraViverHoje: 'Definir para a semana uma oração, uma renúncia e uma ajuda a alguém, e anotar as três.',
  },
  2: {
    titulo: 'A luz no monte',
    texto:
      'Nos três ciclos lê-se hoje a Transfiguração. Jesus sobe ao monte com Pedro, Tiago e João e se mostra resplandecente entre Moisés e Elias, que representam a Lei e os Profetas. Dias antes, tinha anunciado a própria morte. A luz do monte prepara os discípulos para a Cruz e mostra aonde leva o caminho da Quaresma.',
    paraViverHoje: 'Reservar dez minutos de silêncio, longe do telefone, para estar a sós com Jesus.',
  },
  3: {
    titulo: 'Sede de água viva',
    texto:
      'O terceiro domingo chama à conversão. No ano A, Jesus pede água à samaritana e lhe oferece a água viva; a mesma página pode ser lida nos outros anos, sobretudo onde há catecúmenos. Hoje começam os escrutínios: em três domingos seguidos, a comunidade reza por quem será batizado na Vigília Pascal, para que Deus o liberte e fortaleça.',
    paraViverHoje: 'Rezar pelos catecúmenos da paróquia e, se possível, descobrir o nome de um deles.',
  },
  4: {
    titulo: 'Domingo Laetare',
    texto:
      'O nome vem da antífona de entrada em latim: Laetare, Ierusalem, "Alegra-te, Jerusalém" (Is 66,10). Passada a metade da Quaresma, a Igreja deixa entrever a festa: o roxo pode dar lugar ao rosa, o altar pode ter flores e os instrumentos podem soar sozinhos. O rosa só volta em outro domingo do ano, o Gaudete, no Advento.',
    paraViverHoje: 'Pôr uma flor na mesa do almoço e agradecer o caminho feito até aqui.',
  },
  5: {
    titulo: 'A Paixão se aproxima',
    texto:
      'No Evangelho, conforme o ano, Jesus ressuscita Lázaro, fala do grão de trigo que morre para dar fruto ou perdoa a mulher que queriam apedrejar. Tudo já aponta para a Páscoa. Onde se conserva o costume, cruzes e imagens são cobertas com véus a partir de hoje: as cruzes até a Sexta-feira Santa, as imagens até a Vigília Pascal.',
    paraViverHoje: 'Anotar os horários da Semana Santa na paróquia e combinar com a família a participação.',
  },
}

export const LENT_WEEKDAYS: Readonly<Record<string, CardContent>> = {
  '1-1': {
    titulo: 'A mim o fizestes',
    texto:
      'No juízo final, o Rei dirá: "Tive fome e me destes de comer", e se reconhecerá em cada pobre ajudado (Mt 25,31-46). Desse texto vêm seis das sete obras de misericórdia corporais; a sétima, enterrar os mortos, vem do livro de Tobias. No Brasil, a Campanha da Fraternidade propõe em cada Quaresma, desde 1964, um tema para viver essa caridade.',
    paraViverHoje: 'Separar da despensa um alimento de que a família gosta e levá-lo a quem precisa.',
  },
  '1-2': {
    titulo: 'Quando rezardes',
    texto:
      'Jesus adverte contra o excesso de palavras e ensina o Pai-Nosso (Mt 6,7-15). São sete pedidos: os três primeiros olham para Deus, os outros quatro, para as nossas necessidades. A Didaqué, um dos escritos cristãos mais antigos, mandava rezá-lo três vezes por dia. Na Missa, ele abre a preparação para a comunhão.',
    paraViverHoje: 'Rezar o Pai-Nosso de manhã, ao meio-dia e à noite, com uma pausa em cada pedido.',
    oracoes: [{ prayerId: 'pai-nosso', motivo: 'É a oração que Jesus ensina no Evangelho de hoje.' }],
  },
  '1-3': {
    titulo: 'O sinal de Jonas',
    texto:
      'A multidão pede um sinal, e Jesus só lhe oferece o de Jonas, que pregou em Nínive e foi ouvido (Lc 11,29-32). A primeira leitura conta o resto: a cidade inteira jejuou, e o rei trocou o manto pelo pano de saco e sentou-se sobre cinzas (Jn 3,1-10). O gesto das cinzas, que abriu a Quaresma, vem dessa linguagem da Bíblia.',
    paraViverHoje: 'Ler o livro de Jonas, que tem só quatro capítulos e cabe em poucos minutos.',
  },
  '1-4': {
    titulo: 'Pedi e recebereis',
    texto:
      '"Pedi e vos será dado; buscai e achareis; batei e vos será aberto" (Mt 7,7-12). Jesus compara Deus a um pai que não dá uma pedra ao filho que pede pão. Na Missa, esse pedido se faz em comum na oração dos fiéis, depois da homilia ou do Credo: pela Igreja, pelos governantes, pelos que sofrem e pela comunidade.',
    paraViverHoje: 'Fazer uma lista curta de pedidos, com nomes, e apresentá-la a Deus antes de dormir.',
  },
  '1-5': {
    titulo: 'Deixa a tua oferta',
    texto:
      'Se alguém, diante do altar, se lembra de que o irmão tem algo contra ele, deve deixar ali a oferta e ir primeiro se reconciliar (Mt 5,20-26). Esse ensinamento ajuda a entender o gesto da paz, trocado na Missa pouco antes da comunhão: os que vão receber o mesmo Pão desejam uns aos outros a paz de Cristo.',
    paraViverHoje: 'Dar o primeiro passo numa relação esfriada: uma mensagem, um telefonema, um pedido de desculpas.',
  },
  '1-6': {
    titulo: 'Amai os vossos inimigos',
    texto:
      'Jesus pede o que parece impossível: amar os inimigos e rezar por quem persegue, como o Pai, que faz nascer o sol sobre maus e bons (Mt 5,43-48). Esse amor começa na vontade, antes do sentimento: desejar o bem e recusar a vingança. Santo Estêvão, o primeiro mártir, morreu rezando assim pelos que o apedrejavam.',
    paraViverHoje: 'Rezar uma Ave-Maria, dizendo o nome, por uma pessoa difícil de amar.',
  },
  '2-1': {
    titulo: 'A medida que usardes',
    texto:
      'Jesus manda ser misericordioso como o Pai, não julgar e perdoar, porque a medida usada com os outros será usada conosco (Lc 6,36-38). A palavra misericórdia junta, em latim, miséria e coração: Santo Tomás explica que é ter o coração tocado pela miséria alheia. É o que pedimos no começo da Missa: "Senhor, tende piedade de nós".',
    paraViverHoje: 'Calar hoje um julgamento sobre alguém e procurar nele uma qualidade verdadeira.',
  },
  '2-2': {
    titulo: 'O maior seja servo',
    texto:
      'Jesus critica quem busca títulos e os primeiros lugares e diz que o maior deve ser o servo de todos (Mt 23,1-12). O alvo é a vaidade. A Igreja não viu nisso uma proibição da palavra pai: São Paulo se diz pai dos que gerou na fé (1Cor 4,15). Nesse mesmo sentido chamamos o sacerdote de padre, que quer dizer pai.',
    paraViverHoje: 'Fazer em casa, sem comentar, um serviço que costuma sobrar para outra pessoa.',
  },
  '2-3': {
    titulo: 'Beber do cálice',
    texto:
      'A mãe de Tiago e João pede para eles os melhores lugares, e Jesus pergunta aos dois se podem beber o cálice que Ele vai beber (Mt 20,17-28). O cálice, na Bíblia, é a sorte que cabe a alguém; aqui é a Paixão. Tiago o bebeu: foi o primeiro dos Doze a morrer mártir (At 12,2). Quem comunga aceita também esse caminho de serviço.',
    paraViverHoje: 'Perguntar a alguém da família em que se pode ajudar hoje e fazer o que for pedido.',
    ilustracao: 'calice',
  },
  '2-4': {
    titulo: 'Lázaro à porta',
    texto:
      'Um rico se banqueteia todos os dias e não socorre Lázaro, coberto de feridas, deitado à sua porta (Lc 16,19-31). A palavra esmola vem do grego e significa compaixão: antes da moeda, vem o olhar que repara em quem sofre. Com a oração e o jejum, ela forma as três práticas que a Igreja propõe na Quaresma, e uma sustenta a outra.',
    paraViverHoje: 'Parar para falar com alguém que pede ajuda na rua e perguntar o seu nome.',
  },
  '2-5': {
    titulo: 'A pedra rejeitada',
    texto:
      'Os vinhateiros matam o filho do dono para ficar com a vinha. Jesus fala de si e cita o salmo da pedra rejeitada que se tornou a pedra angular (Mt 21,33-43.45-46). Nas sextas-feiras da Quaresma, muitas paróquias rezam a Via-Sacra, que em catorze estações acompanha esse Filho da condenação à morte até o sepulcro.',
    paraViverHoje: 'Rezar a Via-Sacra, na paróquia ou em casa, parando um minuto em cada estação.',
  },
  '2-6': {
    titulo: 'O pai que corre',
    texto:
      'O filho mais novo gasta a herança, passa fome e ensaia um pedido de perdão; o pai o avista de longe e corre para abraçá-lo (Lc 15,1-3.11-32). A parábola tem os passos da confissão: cair em si, levantar-se, dizer o pecado, ser recebido. Na absolvição, dada em nome de Cristo, é o abraço desse pai que se recebe.',
    paraViverHoje: 'Preparar um exame de consciência e escolher o dia da confissão antes da Páscoa.',
  },
  '3-1': {
    titulo: 'O banho de Naamã',
    texto:
      'Em Nazaré, Jesus lembra que Deus curou Naamã, um estrangeiro, quando havia muitos leprosos em Israel; os conterrâneos se enfurecem e querem jogá-lo do monte (Lc 4,24-30). Naamã mergulhou sete vezes no Jordão (2Rs 5,1-15), e os cristãos viram ali uma figura do Batismo. A água benta na entrada da Igreja recorda o nosso.',
    paraViverHoje: 'Entrar numa Igreja e fazer o sinal da cruz com água benta, lembrando o próprio Batismo.',
  },
  '3-2': {
    titulo: 'Setenta vezes sete',
    texto:
      'Pedro propõe perdoar até sete vezes, e Jesus responde: setenta vezes sete, isto é, sempre. Na parábola, um servo perdoado de uma dívida enorme aperta o companheiro por uma quantia pequena (Mt 18,21-35). Em toda Missa assumimos esse compromisso ao rezar "assim como nós perdoamos a quem nos tem ofendido".',
    paraViverHoje: 'Perdoar uma dívida pequena: um atraso, uma palavra atravessada, um favor não retribuído.',
  },
  '3-3': {
    titulo: 'Nem a menor letra',
    texto:
      'Jesus diz que não veio abolir a Lei e os Profetas, mas cumpri-los, e que nem a menor letra passará (Mt 5,17-19). Por isso a Igreja lê o Antigo Testamento na primeira leitura dos domingos; a exceção é o Tempo Pascal, com os Atos dos Apóstolos. Os dez mandamentos continuam valendo, e Cristo mostra até onde eles chegam.',
    paraViverHoje: 'Reler os dez mandamentos (Ex 20,1-17) e deter-se naquele que mais custa.',
  },
  '3-4': {
    titulo: 'O dedo de Deus',
    texto:
      'Acusam Jesus de expulsar demônios pelo poder do chefe deles. Ele responde que um reino dividido cai e que age "pelo dedo de Deus" (Lc 11,14-23). Na Vigília Pascal, de velas acesas, os fiéis ouvem a pergunta feita no Batismo, se renunciam a Satanás, e respondem: "Renuncio". A Quaresma prepara essa resposta.',
    paraViverHoje: 'Identificar um hábito que afasta de Deus e renunciar a ele, em oração, com palavras próprias.',
  },
  '3-5': {
    titulo: 'O primeiro mandamento',
    texto:
      'Um escriba pergunta qual é o maior mandamento. Jesus responde com o Shemá, a oração que os judeus rezam de manhã e à noite: "Ouve, Israel", e amar a Deus de todo o coração (Mc 12,28-34). Logo acrescenta o amor ao próximo. Os dois andam juntos também na Quaresma: a oração volta o coração para Deus, e a esmola, para o irmão.',
    paraViverHoje: 'Decorar a resposta de Jesus ao escriba e repeti-la ao acordar e ao deitar.',
  },
  '3-6': {
    titulo: 'O publicano no templo',
    texto:
      'O fariseu agradece por ser melhor que os outros; o publicano, lá atrás, bate no peito e só pede piedade. É este que volta para casa justificado (Lc 18,9-14). No "Eu confesso", ao dizer "por minha culpa", repetimos na Missa o gesto dele. A mão aponta para o próprio coração, e os pecados do vizinho ficam de fora.',
    paraViverHoje: 'Repetir durante o dia a oração do publicano: Meu Deus, tem piedade de mim, pecador.',
  },
  '4-1': {
    titulo: 'Vai, teu filho vive',
    texto:
      'Um funcionário do rei pede a cura do filho doente. Jesus diz apenas "Vai, teu filho vive", e o homem acredita antes de ver (Jo 4,43-54). São João chama os milagres de sinais, porque mostram quem Jesus é. A partir de hoje, o Evangelho dos dias de semana passa a ser o dele, lido quase em sequência até perto da Páscoa.',
    paraViverHoje: 'Confiar a Deus uma pessoa doente e repetir ao longo do dia: Senhor, eu creio.',
  },
  '4-2': {
    titulo: 'Queres ficar curado?',
    texto:
      'Junto à piscina de Betesda, Jesus encontra um homem doente há trinta e oito anos e pergunta se ele quer ficar curado (Jo 5,1-16). O Senhor continua a visitar os que sofrem na Unção dos Enfermos, sacramento para quem está gravemente doente ou enfraquecido pela idade. Não é preciso esperar a última hora, e pode ser recebido mais de uma vez.',
    paraViverHoje: 'Visitar um doente ou perguntar à família se ele gostaria de receber o padre.',
  },
  '4-3': {
    titulo: 'Da morte para a vida',
    texto:
      'Acusado de violar o sábado, Jesus responde: "Meu Pai trabalha sempre, e eu também trabalho". Quem ouve a sua palavra e crê passou da morte para a vida, e ao Filho o Pai confiou todo julgamento (Jo 5,17-30). O Credo professa o mesmo ao dizer que Ele virá julgar os vivos e os mortos. O juiz é quem deu a vida por nós.',
    paraViverHoje: 'Rezar o Credo devagar, com uma pausa onde ele fala da vinda de Cristo para julgar.',
    oracoes: [{ prayerId: 'credo-apostolos', motivo: 'Professa que Cristo virá julgar os vivos e os mortos, como diz o Evangelho de hoje.' }],
  },
  '4-4': {
    titulo: 'As Escrituras dão testemunho',
    texto:
      'Aos que o contestam, Jesus diz que as Escrituras, tão estudadas por eles, dão testemunho dele (Jo 5,31-47). Os monges deram forma a um modo de lê-las com esse olhar, a lectio divina, ou leitura orante: ler um trecho curto, meditar no que ele diz, responder com a oração e ficar em silêncio diante de Deus.',
    paraViverHoje: 'Fazer a leitura orante de poucos versículos, por exemplo os do Evangelho de hoje.',
  },
  '4-5': {
    titulo: 'A sua hora',
    texto:
      'Em Jerusalém, na festa das Tendas, querem prender Jesus, mas ninguém lhe põe as mãos, porque a sua hora ainda não tinha chegado (Jo 7,1-2.10.25-30). A hora, em São João, é a da Cruz, numa sexta-feira. Por isso toda sexta do ano é dia de penitência: abstinência de carne ou, no Brasil, também outra prática de piedade ou de caridade.',
    paraViverHoje: 'Deixar a carne hoje e dar a quem precisa o valor que seria gasto com ela.',
  },
  '4-6': {
    titulo: 'A coragem de Nicodemos',
    texto:
      'O povo se divide sobre Jesus, e até os guardas voltam sem prendê-lo: "Ninguém jamais falou como esse homem". Só Nicodemos pede que o ouçam antes de condená-lo (Jo 7,40-53). Ele aparece três vezes em São João: procura Jesus de noite, defende-o aqui e ajuda a sepultá-lo. A fé dele amadureceu aos poucos, como a de muita gente.',
    paraViverHoje: 'Defender alguém ausente quando a conversa se voltar contra ele.',
  },
  '5-1': {
    titulo: 'A primeira pedra',
    texto:
      'Querem apedrejar uma mulher surpreendida em adultério, e Jesus diz que atire a primeira pedra quem não tiver pecado. Um a um, todos vão embora (Jo 8,1-11). Ele não a condena e pede que não peque mais: perdão e vida nova vêm juntos. No ano C, como esse Evangelho já é o do domingo, lê-se hoje "Eu sou a luz do mundo" (Jo 8,12-20).',
    paraViverHoje: 'Largar uma pedra: apagar um comentário duro ou desistir de espalhar a falta de alguém.',
  },
  '5-2': {
    titulo: 'Quando for levantado',
    texto:
      'Jesus diz que, quando levantarem o Filho do Homem, saberão quem Ele é (Jo 8,21-30). A primeira leitura lembra a serpente de bronze erguida no deserto: quem a olhava ficava curado (Nm 21,4-9). Junto ao altar há sempre uma cruz com a imagem do Crucificado, porque a Missa torna presente o seu sacrifício. É para Ele que se olha.',
    paraViverHoje: 'Ficar alguns minutos em silêncio diante de um crucifixo, só olhando.',
  },
  '5-3': {
    titulo: 'A verdade vos libertará',
    texto:
      'Aos que creram nele, Jesus promete: "Conhecereis a verdade, e a verdade vos libertará". Livre, explica, é quem deixa de ser escravo do pecado (Jo 8,31-42). O exame de consciência serve a essa verdade: repassar o dia, ou a vida, diante de Deus, sem desculpas e sem desespero. É o primeiro passo de uma boa confissão.',
    paraViverHoje: 'Examinar o dia antes de dormir: agradecer, reconhecer as faltas, pedir perdão e recomeçar.',
  },
  '5-4': {
    titulo: 'Antes de Abraão',
    texto:
      '"Antes que Abraão existisse, eu sou" (Jo 8,51-59). Jesus toma para si o nome revelado a Moisés na sarça ardente (Ex 3,14). Os ouvintes entendem e pegam em pedras, mas Ele se esconde e sai do templo. Há autores que ligam a esse versículo o costume de cobrir as imagens no fim da Quaresma, como se o Senhor se ocultasse.',
    paraViverHoje: 'Inclinar levemente a cabeça ao dizer o nome de Jesus, gesto antigo que a Missa conserva.',
  },
  '5-5': {
    titulo: 'Crede nas obras',
    texto:
      'De novo pegam em pedras contra Jesus, e Ele pede que creiam ao menos nas obras que faz em nome do Pai (Jo 10,31-42). Muita gente chama este dia de sexta-feira das Dores: durante séculos celebrou-se nele Nossa Senhora das Dores, hoje festejada em 15 de setembro, e o Missal ainda traz uma oração opcional que a lembra na Paixão.',
    paraViverHoje: 'Rezar uma Ave-Maria por uma mãe que perdeu um filho e, se possível, dar-lhe um telefonema.',
  },
  '5-6': {
    titulo: 'Um só pelo povo',
    texto:
      'Depois da ressurreição de Lázaro, Caifás diz que convém morrer um só homem pelo povo. Sem saber, profetiza: Jesus vai morrer para reunir os filhos de Deus dispersos (Jo 11,45-56). O Credo chama de una e católica a Igreja nascida dessa reunião; católica, em grego, quer dizer universal. Amanhã, com os ramos, ela entra com Ele em Jerusalém.',
    paraViverHoje: 'Separar um ramo verde para a Missa de Ramos e uma oferta para a Coleta da Solidariedade.',
  },
}

export const HOLY_WEEK: Readonly<Record<number, CardContent>> = {
  1: {
    titulo: 'O perfume de Betânia',
    texto:
      'Seis dias antes da Páscoa, Maria, irmã de Lázaro, derrama sobre os pés de Jesus um perfume de nardo puro, e a casa se enche do aroma (Jo 12,1-11). Judas reclama do desperdício; Jesus vê ali um sinal da sua sepultura. Nestes dias, o bispo celebra com os padres a Missa do Crisma, em que abençoa os óleos e consagra o crisma, um óleo perfumado.',
    paraViverHoje: 'Oferecer a Jesus um tempo que faça falta, como Maria ofereceu o perfume: uma visita ao Santíssimo, por exemplo.',
  },
  2: {
    titulo: 'Era noite',
    texto:
      'À mesa da última ceia, Jesus anuncia que um dos seus o trairá. Judas recebe o pão e sai; "era noite", escreve São João. A Pedro, que promete dar a vida, Jesus diz que o galo não cantará antes de três negações (Jo 13,21-33.36-38). Os dois vão falhar, mas Pedro chora e volta: ninguém precisa passar estes dias longe do perdão.',
    paraViverHoje: 'Procurar a confissão antes do Tríduo; muitas paróquias oferecem mais horários nesta semana.',
  },
  3: {
    titulo: 'Trinta moedas',
    texto:
      'Judas combina entregar Jesus por trinta moedas de prata (Mt 26,14-25), o valor que a antiga Lei fixava como indenização por um escravo (Ex 21,32). Em alguns lugares se reza nestes dias o Ofício de Trevas: entre salmos, as velas são apagadas uma a uma, até restar só a que representa Cristo. Amanhã à noite, com a Missa da Ceia, começa o Tríduo.',
    paraViverHoje: 'Adiantar compras e compromissos, para viver com calma os três dias do Tríduo.',
    ilustracao: 'vela',
  },
}
