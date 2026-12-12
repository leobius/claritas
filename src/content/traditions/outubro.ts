import { type MonthTraditions, cascudo, diretorio } from './fontes'
import { enchiridion, guerangerPentecostes5 } from './fontes-ago-nov'

export const OUTUBRO: MonthTraditions = {
  celebracoes: {
    'anjos-da-guarda': [
      {
        texto:
          'Entre as orações ao Anjo da Guarda, o Angele Dei, o "Santo Anjo do Senhor", é especialmente popular: muitas famílias o rezam nas orações da manhã e da noite, ou junto com o Angelus.',
        fonte: diretorio('216'),
      },
      {
        texto:
          'O Brasil recebeu de Portugal e conserva a devoção ao anjo da guarda, companheiro invisível de cada pessoa, com orações populares como esta, colhida em Natal: "Anjo da minha guarda, / Semelhança do Senhor, / Que para mim foi criado, / Para ser meu guardador!".',
        fonte: cascudo('Anjo da Guarda', '59-60'),
      },
      {
        texto:
          'A festa própria dos Anjos da Guarda nasceu da piedade dos fiéis: várias Igrejas já a celebravam quando Paulo V a permitiu em 1608, e Clemente X a fixou em 1670 no dia 2 de outubro, o primeiro dia livre depois de São Miguel.',
        fonte: guerangerPentecostes5('316'),
      },
    ],
    'sao-francisco-de-assis': [
      {
        texto:
          'São Francisco das Chagas do Canindé, no Ceará, é centro de romarias de todo o Norte do Brasil, com até cem mil romeiros em certos anos. É rara a casa do sertão nordestino sem o registro da imagem e sua medida, e o povo diz: "Quem não foi a Canindé / Cristão não é".',
        fonte: cascudo('Canindé', '188'),
      },
    ],
    'sao-benedito': [
      {
        texto:
          'São Benedito, frade negro e humilde da Sicília, morto em Palermo em 1589, não aprendeu a ler e chegou a guardião do seu convento. Por sua cor, teve no Brasil culto tradicional e muito querido entre os negros, que celebravam suas festas com procissões e a representação dos congos. Cantava-se: "Meu São Benedito, / É santo de preto; / Ele bebe garapa, / Ele ronca no peito".',
        fonte: cascudo('Benedito', '118-119'),
      },
      {
        texto:
          'Conta-se que, levando o lixo do convento numa aba do hábito, Benedito foi detido pelo vice-rei da Sicília, que quis ver o que levava, e a aba apareceu cheia de flores.',
        fonte: cascudo('Benedito', '118'),
        lenda: true,
      },
      {
        texto:
          'Na festa de São Benedito em Gurupá, no Baixo Amazonas, os devotos lançam velas de cera às águas em homenagem ao santo, protetor dos navegantes.',
        fonte: cascudo('Vela', '786'),
      },
    ],
    'nossa-senhora-do-rosario': [
      {
        texto:
          'Leão XIII consagrou o mês de outubro à devoção do Rosário, deu a Nossa Senhora, na ladainha, o título de Rainha do Santíssimo Rosário e elevou esta festa, memória da vitória de Lepanto, alcançada num domingo, 7 de outubro de 1571.',
        fonte: guerangerPentecostes5('295-297'),
      },
      {
        texto:
          'Já em 1674, na Igreja de Nossa Senhora do Rosário dos Homens Pretos, no Recife, eram coroados o rei e a rainha de Congo. As irmandades do Rosário apoiavam essas coroações: os negros, escravos e forros, buscavam o casal real em cortejo, com danças e bailados, e o levavam à Igreja, onde o vigário o coroava. Nossa Senhora do Rosário era tida como padroeira dos pretos.',
        fonte: cascudo('Congadas, Congados, Congos', '242-243'),
      },
      {
        texto:
          'A Igreja concede indulgência plenária a quem reza piedosamente o Rosário numa igreja ou oratório, em família, em comunidade religiosa ou numa reunião de fiéis; nos demais casos, a indulgência é parcial.',
        fonte: enchiridion('17, § 1, 1.º'),
      },
    ],
    'nossa-senhora-aparecida': [
      {
        texto:
          'Em 1717, os pescadores João Alves, Domingos Garcia e Filipe Pedroso lançavam em vão as redes no rio Paraíba, perto de Guaratinguetá, para a mesa do Conde de Assumar. João Alves pescou uma pequenina imagem de barro, mutilada; adiante, a tarrafa trouxe a cabeça que faltava, e a partir daí o peixe abundou. A imagem, escura, ficou com Filipe Pedroso, e as devoções começaram.',
        fonte: cascudo('Aparecida', '65'),
      },
      {
        texto:
          'Do oratório da família Pedroso nasceu uma capela em 1745, depois a Basílica. Em 1904 a imagem foi solenemente coroada, e em 1930 Pio XI declarou Nossa Senhora Aparecida Padroeira Principal do Brasil. O "ABC de Nossa Senhora Aparecida" correu todo o país, e o santuário é centro de peregrinação constante.',
        fonte: cascudo('Aparecida', '65-66'),
      },
      {
        texto:
          'Neste mês de outubro, no segundo domingo, Belém do Pará celebra o Círio de Nazaré, desde o primeiro Círio de 1793: a imagem de Nossa Senhora de Nazaré é levada em procissão, com o carro dos milagres, os ex-votos de cera e as promessas pagas à velha maneira portuguesa. É a festa mais concorrida do Norte e do Nordeste, e possivelmente a que reúne a maior massa de devotos.',
        fonte: cascudo('Círio de Nazaré', '232-233'),
      },
    ],
  },
  dias: {},
}
