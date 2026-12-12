import type { Costume } from '../types'
import { type MonthTraditions, cascudo, diretorio, ritual } from './fontes'
import { guerangerDepoisPentecostes4 } from './fontes-mai-jul'

const MES_DE_SANT_ANA: Costume = {
  texto:
    'O povo chama julho de mês de Sant’Ana. A mãe de Nossa Senhora é a protetora das mulheres casadas, sobretudo das grávidas, que lhe oferecem novenas durante a gestação e pedem a sua ajuda na hora do parto.',
  fonte: cascudo('Ana', '48'),
}

export const JULHO: MonthTraditions = {
  celebracoes: {
    'santa-isabel-de-portugal': [
      {
        texto:
          'A Rainha Santa Isabel de Portugal, esposa do Rei Dom Dinis, deu início no século XIV à festa do Divino Espírito Santo, começando pela Igreja do Espírito Santo em Alenquer. Dali a devoção se espalhou por Portugal e chegou ao Brasil no século XVI.',
        fonte: cascudo('Divino', '294'),
      },
    ],
    'nossa-senhora-do-carmo': [
      {
        texto:
          'O escapulário de Nossa Senhora do Carmo é uma forma reduzida do hábito dos frades carmelitas e o mais difundido dos escapulários. É sinal da relação filial com a Virgem do Carmo e de quem se entrega à sua proteção. A Igreja pede que seja imposto com um rito próprio, depois de uma preparação, e não de improviso.',
        fonte: `${diretorio('205')}; ${ritual('Benedictio et impositio scapularis B. Mariae Virg. de Monte Carmelo', '581-583')}`,
      },
      {
        texto:
          'Conta a tradição carmelita que, no século XIII, Nossa Senhora apareceu a São Simão Stock, superior da Ordem, entregou-lhe o escapulário e disse: "Quem morrer com este hábito não padecerá o fogo eterno".',
        fonte: guerangerDepoisPentecostes4('118-119'),
        lenda: true,
      },
      {
        texto:
          'No sertão, os bentinhos do Carmo eram indispensáveis ao pescoço. Diz o povo que quem usa os bentinhos do Carmo não morre em pecado mortal nem sem absolvição.',
        fonte: cascudo('Bentinhos', '119'),
        lenda: true,
      },
      {
        texto:
          'Surgiu a Confraria do Escapulário, que fez participar dos méritos da Ordem do Carmo todos os que o recebem. No século XVIII, Bento XIII estendeu a toda a Igreja a festa de 16 de julho.',
        fonte: guerangerDepoisPentecostes4('120'),
      },
    ],
    'sao-tiago': [
      {
        texto:
          'Conta-se que o corpo de São Tiago foi sepultado às escondidas por dois discípulos no norte da Espanha e que, séculos depois, luzes vistas sobre o túmulo esquecido revelaram o lugar, chamado desde então campo das estrelas, Compostela.',
        fonte: guerangerDepoisPentecostes4('192'),
        lenda: true,
      },
      {
        texto:
          'Multidões de santos, penitentes, reis e gente simples peregrinaram durante séculos até o túmulo de São Tiago, em Compostela. Muitos se santificaram construindo estradas e pontes para facilitar o caminho dos peregrinos.',
        fonte: guerangerDepoisPentecostes4('196-197'),
      },
      {
        texto:
          'Em Portugal e no Brasil, a Via Láctea é chamada carreiro de Santiago, e diz o povo que todas as almas devem atravessá-lo no caminho do céu. Canta-se em Portugal: "Quem lá não for em vida, há de ir lá depois da morte".',
        fonte: cascudo('Carreiro', '200'),
        lenda: true,
      },
      {
        texto:
          'Conta a tradição espanhola que, na batalha de Clavijo, por volta de 845, São Tiago apareceu num cavalo branco, com um estandarte branco marcado com a cruz vermelha, e levou os cristãos à vitória.',
        fonte: guerangerDepoisPentecostes4('192'),
        lenda: true,
      },
    ],
    'sao-cristovao': [
      {
        texto:
          'A lenda conta que Cristóvão, homem forte da Lícia, fez voto de carregar os viajantes nos ombros através de uma correnteza perigosa. Uma noite levou um menino que foi pesando cada vez mais: era o próprio Cristo, "aquele que carrega o mundo". O nome Cristóvão quer dizer "o que leva Cristo".',
        fonte: guerangerDepoisPentecostes4('197'),
        lenda: true,
      },
      {
        texto:
          'São Cristóvão é contado entre os santos auxiliadores, invocado contra tempestades, pestes e acidentes de toda espécie. Em muitos lugares, no dia 25 de julho, abençoavam-se as frutas dos pomares sob a proteção de São Cristóvão e de São Tiago.',
        fonte: guerangerDepoisPentecostes4('198'),
      },
    ],
    'joaquim-e-ana': [
      MES_DE_SANT_ANA,
      {
        texto:
          'A festa de Sant’Ana em 26 de julho foi estendida a toda a Igreja por Gregório XIII em 1584. A Igreja de Apt, na Provença, guardava desde os primeiros séculos relíquias da santa e já a festejava um século antes.',
        fonte: `${guerangerDepoisPentecostes4('205-206')}; ${cascudo('Ana', '48')}`,
      },
      {
        texto:
          'Entre 1623 e 1625, em Keranna, perto de Auray, na Bretanha, Sant’Ana apareceu ao camponês Yves Nicolazic e lhe mostrou uma antiga imagem enterrada no campo que ele cultivava. As graças alcançadas ali fizeram de Sainte-Anne-d’Auray uma das grandes romarias da cristandade.',
        fonte: guerangerDepoisPentecostes4('206'),
        lenda: true,
      },
    ],
  },
  dias: {
    '07-01': [MES_DE_SANT_ANA],
    '07-08': [MES_DE_SANT_ANA],
    '07-12': [MES_DE_SANT_ANA],
    '07-18': [MES_DE_SANT_ANA],
    '07-27': [MES_DE_SANT_ANA],
  },
}
