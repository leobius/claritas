import type { RosaryMysterySet } from '../types'

export const STEPS: readonly string[] = [
  'Segure o crucifixo e faça o sinal da cruz.',
  'Ainda no crucifixo, reze o Credo dos Apóstolos.',
  'Na primeira conta grande, reze um Pai-Nosso.',
  'Nas três contas pequenas seguintes, reze três Ave-Marias. É costume pedir, em cada uma, o aumento da fé, da esperança e da caridade.',
  'Reze um Glória ao Pai.',
  'Anuncie o primeiro mistério do dia, por exemplo: "Primeiro mistério gozoso: a Anunciação do anjo a Nossa Senhora". Se quiser, leia a passagem do Evangelho ou a meditação.',
  'Na conta grande, reze um Pai-Nosso.',
  'Nas dez contas pequenas, reze dez Ave-Marias, com o pensamento posto no mistério.',
  'No fim da dezena, reze um Glória ao Pai e, por costume, a Oração de Fátima (Ó meu Jesus).',
  'Repita o mesmo para o segundo, o terceiro, o quarto e o quinto mistério: anunciar o mistério, um Pai-Nosso, dez Ave-Marias, um Glória ao Pai e a Oração de Fátima.',
  'Terminadas as cinco dezenas, reze, por costume, o agradecimento "Infinitas graças vos damos" e, em seguida, a Salve-Rainha, com o versículo "Rogai por nós, santa Mãe de Deus. Para que sejamos dignos das promessas de Cristo".',
  'Faça o sinal da cruz e beije o crucifixo, se quiser.',
]

export const ABOUT_ROSARY: readonly string[] = [
  'O Rosário tradicional tem quinze mistérios, em três grupos de cinco: gozosos, dolorosos e gloriosos, cada um com uma dezena de Ave-Marias. O terço é, como o nome diz, a terça parte dele: um grupo de cinco mistérios. A forma que conhecemos se fixou entre os séculos XV e XVI, ligada à pregação dos dominicanos, e o papa São Pio V a confirmou em 1569.',
  'Em 2002, na carta Rosarium Virginis Mariae, São João Paulo II propôs acrescentar cinco mistérios luminosos, sobre a vida pública de Cristo, e sugeriu a distribuição atual pelos dias da semana. Antes disso, rezavam-se os gozosos na segunda e na quinta, os dolorosos na terça e na sexta, e os gloriosos na quarta, no sábado e no domingo.',
  'O terço não é repetição vazia. As Ave-Marias são como o fundo de uma música, enquanto o pensamento fica no mistério: a cada dezena, olha-se uma cena da vida de Cristo com os olhos de Maria.',
  'O Rosário inteiro pode ser rezado todos os dias, diz a carta de 2002, e há quem o faça. Muitos rezam só uma parte, seguindo os dias da semana, e essa ordem não tira a liberdade de meditar outros mistérios.',
]

export const ROSARY_SOURCES: readonly string[] = [
  'São João Paulo II, Carta apostólica Rosarium Virginis Mariae, 16 de outubro de 2002, n. 19 e 38. https://www.vatican.va/content/john-paul-ii/pt/apost_letters/2002/documents/hf_jp-ii_apl_20021016_rosarium-virginis-mariae.html',
]

export const MYSTERIES: readonly RosaryMysterySet[] = [
  {
    id: 'gozosos',
    nome: 'Mistérios gozosos',
    dias: [1, 6],
    misterios: [
      {
        titulo: 'A Anunciação do anjo a Nossa Senhora',
        meditacao: 'O anjo Gabriel anuncia a Maria que ela será a mãe do Filho de Deus, e ela responde: faça-se em mim segundo a tua palavra. Peçamos a humildade de dizer sim a Deus.',
        referencia: 'Lc 1,26-38',
      },
      {
        titulo: 'A Visitação de Nossa Senhora a Santa Isabel',
        meditacao: 'Maria parte às pressas para servir a prima idosa, e João salta de alegria no seio de Isabel ao ouvir a sua voz. Peçamos a caridade com o próximo.',
        referencia: 'Lc 1,39-56',
      },
      {
        titulo: 'O Nascimento de Jesus em Belém',
        meditacao: 'O Filho de Deus nasce pobre, numa manjedoura, e os primeiros a adorá-lo são os pastores. Peçamos o desapego e o espírito de pobreza.',
        referencia: 'Lc 2,1-20',
      },
      {
        titulo: 'A Apresentação do Menino Jesus no Templo',
        meditacao: 'Maria e José cumprem a lei e oferecem o Menino a Deus; o velho Simeão o reconhece como luz das nações e anuncia a Maria uma espada de dor. Peçamos a obediência e a pureza.',
        referencia: 'Lc 2,22-38',
      },
      {
        titulo: 'A Perda e o Encontro do Menino Jesus no Templo',
        meditacao: 'Depois de três dias de angústia, Maria e José encontram Jesus entre os doutores, ocupado com as coisas do Pai. Peçamos a graça de buscar Jesus sempre, e de reencontrá-lo quando o perdermos pelo pecado.',
        referencia: 'Lc 2,41-52',
      },
    ],
  },
  {
    id: 'luminosos',
    nome: 'Mistérios luminosos',
    dias: [4],
    misterios: [
      {
        titulo: 'O Batismo de Jesus no Jordão',
        meditacao: 'Jesus, que não tinha pecado, desce às águas com os pecadores; o céu se abre e o Pai diz: este é o meu Filho amado. Peçamos a fidelidade às promessas do nosso batismo.',
        referencia: 'Mt 3,13-17',
      },
      {
        titulo: 'A Autorrevelação de Jesus nas Bodas de Caná',
        meditacao: 'A pedido de Maria, Jesus transforma a água em vinho e os discípulos creem nele. Ela nos diz o mesmo que aos servos: fazei tudo o que ele vos disser. Peçamos a confiança na intercessão de Maria.',
        referencia: 'Jo 2,1-11',
      },
      {
        titulo: 'O Anúncio do Reino de Deus e o convite à conversão',
        meditacao: 'Jesus anda pela Galileia pregando: o tempo se cumpriu, o reino de Deus está próximo, convertei-vos e crede no Evangelho. Peçamos a conversão do coração e a confiança na misericórdia.',
        referencia: 'Mc 1,14-15',
      },
      {
        titulo: 'A Transfiguração de Jesus',
        meditacao: 'No monte, diante de Pedro, Tiago e João, o rosto de Jesus brilha como o sol, e o Pai manda: escutai-o. Peçamos o desejo da santidade e a escuta da palavra de Cristo.',
        referencia: 'Lc 9,28-36',
      },
      {
        titulo: 'A Instituição da Eucaristia',
        meditacao: 'Na última ceia, Jesus toma o pão e o vinho e diz: isto é o meu corpo, isto é o meu sangue. Fica conosco até o fim dos tempos. Peçamos o amor à Eucaristia e a reverência diante do Santíssimo Sacramento.',
        referencia: 'Lc 22,14-20',
      },
    ],
  },
  {
    id: 'dolorosos',
    nome: 'Mistérios dolorosos',
    dias: [2, 5],
    misterios: [
      {
        titulo: 'A Agonia de Jesus no Horto das Oliveiras',
        meditacao: 'Jesus reza em angústia, com suor de sangue, e se entrega: não se faça a minha vontade, mas a tua. Peçamos a contrição dos pecados e a conformidade com a vontade de Deus.',
        referencia: 'Lc 22,39-46',
      },
      {
        titulo: 'A Flagelação de Jesus',
        meditacao: 'Pilatos manda açoitar Jesus, que sofre em silêncio no corpo pelos nossos pecados. Peçamos a pureza e a mortificação dos sentidos.',
        referencia: 'Jo 19,1',
      },
      {
        titulo: 'A Coroação de espinhos',
        meditacao: 'Os soldados cobrem Jesus com um manto de púrpura, põem-lhe uma coroa de espinhos e zombam dele como rei. Peçamos a humildade e a vitória sobre o orgulho.',
        referencia: 'Mt 27,27-31',
      },
      {
        titulo: 'Jesus carrega a cruz até o Calvário',
        meditacao: 'Jesus carrega a cruz pelas ruas de Jerusalém, ajudado por Simão de Cirene, e consola as mulheres que choram. Peçamos a paciência nas cruzes de cada dia.',
        referencia: 'Lc 23,26-32',
      },
      {
        titulo: 'A Crucifixão e morte de Jesus',
        meditacao: 'Jesus é pregado na cruz, perdoa os que o crucificam, entrega-nos Maria como mãe e morre dizendo: Pai, em tuas mãos entrego o meu espírito. Peçamos o amor a Cristo crucificado e a graça de uma boa morte.',
        referencia: 'Lc 23,33-46; Jo 19,25-30',
      },
    ],
  },
  {
    id: 'gloriosos',
    nome: 'Mistérios gloriosos',
    dias: [0, 3],
    misterios: [
      {
        titulo: 'A Ressurreição de Jesus',
        meditacao: 'Na manhã do primeiro dia da semana, o túmulo está vazio: Cristo venceu a morte, como tinha dito. Peçamos uma fé viva na ressurreição.',
        referencia: 'Mt 28,1-10',
      },
      {
        titulo: 'A Ascensão de Jesus ao céu',
        meditacao: 'Quarenta dias depois da Páscoa, Jesus sobe ao céu diante dos discípulos e promete voltar. Peçamos o desejo do céu.',
        referencia: 'At 1,6-11',
      },
      {
        titulo: 'A Vinda do Espírito Santo sobre os apóstolos',
        meditacao: 'No dia de Pentecostes, reunidos com Maria, os apóstolos recebem o Espírito Santo em línguas de fogo e começam a anunciar o Evangelho. Peçamos os dons do Espírito Santo.',
        referencia: 'At 2,1-4',
      },
      {
        titulo: 'A Assunção de Nossa Senhora ao céu',
        meditacao: 'Terminada a sua vida terrena, Maria é levada ao céu em corpo e alma, como Pio XII definiu solenemente em 1950. Peçamos a graça de uma boa morte e a devoção a Maria.',
        referencia: 'Ap 12,1; Pio XII, Munificentissimus Deus (1950)',
      },
      {
        titulo: 'A Coroação de Nossa Senhora como Rainha do céu e da terra',
        meditacao: 'Maria, a mulher vestida de sol, é coroada pelo seu Filho como Rainha dos anjos e dos santos. Peçamos a perseverança final e a confiança na sua intercessão.',
        referencia: 'Ap 12,1',
      },
    ],
  },
]
