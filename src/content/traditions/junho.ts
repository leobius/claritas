import type { Costume } from '../types'
import { type MonthTraditions, cascudo, diretorio, ritual } from './fontes'
import { cardimNarrativa, guerangerDepoisPentecostes3 } from './fontes-mai-jul'

const MASTROS_DE_JUNHO: Costume = {
  texto:
    'Em muitas localidades do Brasil se ergue diante da Igreja, com música, cantos e foguetes, o mastro de São João ou do padroeiro, que abre a festa. Em outros lugares se planta uma árvore pelos três santos de junho, Santo Antônio, São João e São Pedro, e nela se penduram frutas, flores e enfeites de papel.',
  fonte: cascudo('Mastros', '481'),
}

const TREZENA_DE_SANTO_ANTONIO: Costume = {
  texto:
    'Os devotos de Santo Antônio fazem a trezena: treze dias oferecidos ao santo, com orações e leituras de exemplos de sua vida, em terças-feiras seguidas. Rezam também o responso de Santo Antônio, "Si quaeris miracula", que muitos sabem de cor em latim ou em português.',
  fonte: cascudo('Antônio', '60'),
}

const BANDEIRAS_JUNINAS: Costume = {
  texto:
    'No Norte do Brasil, de Santo Antônio, 13 de junho, a São Pedro, 29, era costume manter uma bandeira hasteada à porta de casa. Os rapazes às vezes furtavam uma delas e a devolviam na véspera de São Pedro, em cortejo, com música e festa na casa dos donos.',
  fonte: cascudo('Pedro', '604'),
}

const VESPERA_DE_SAO_JOAO: Costume = {
  texto:
    'Na véspera de São João, o Ritual Romano traz a bênção da fogueira, feita pelo clero fora da Igreja: pede-se a Deus, luz indefectível, que santifique este fogo novo, e canta-se o hino Ut queant laxis. A missão de João, testemunha da luz, deu sentido cristão ao costume das fogueiras.',
  fonte: `${ritual('Benedictio rogi in Vigilia Nativitatis S. Joannis Baptistae', '439-440')}; ${diretorio('225')}`,
}

const VESPERA_DE_SAO_PEDRO: Costume = {
  texto:
    'Na véspera de São Pedro, quem tinha Pedro no nome acendia uma grande fogueira diante da porta e soltava foguetes. Viajantes que chegaram a Campinas na noite de 28 de junho, no século XIX, viram a planície coberta de fogueiras e pensaram estar diante de uma cidade sitiada.',
  fonte: cascudo('Pedro', '604'),
}

export const JUNHO: MonthTraditions = {
  celebracoes: {
    'santo-antonio': [
      {
        texto:
          'Santo Antônio é um dos santos mais populares do Brasil, orago de mais freguesias que qualquer outro. O povo o procura sobretudo para achar as coisas perdidas e para arranjar casamento.',
        fonte: cascudo('Antônio', '60'),
      },
      TREZENA_DE_SANTO_ANTONIO,
      {
        texto:
          'O Ritual Romano traz uma bênção dos lírios na festa de Santo Antônio. Pede-se que, levados com devoção ou guardados em casa, afastem os demônios, ajudem a guardar a castidade e tragam saúde, paz e graça, pela intercessão do santo.',
        fonte: ritual('Benedictio liliorum in Festo S. Antonii Patavini', '553-554'),
      },
      {
        texto:
          'No Brasil colonial, Santo Antônio recebeu patentes militares: foi capitão na Fortaleza da Barra, na Bahia, em 1705, e tenente-coronel no Rio de Janeiro em 1814, com soldo, que na Bahia foi pago até 1907. Nos dias de festa, a imagem do Convento de Santo Antônio, no Rio, saía com espada, banda e dragonas.',
        fonte: cascudo('Antônio', '61-62'),
      },
      {
        texto:
          'Conta-se que, em Montpellier, sumiu o comentário aos Salmos que Antônio usava para ensinar teologia aos frades, e o ladrão foi forçado pelo próprio demônio a devolvê-lo. Daí viria a devoção a Santo Antônio para achar as coisas perdidas.',
        fonte: guerangerDepoisPentecostes3('181'),
        lenda: true,
      },
    ],
    'natividade-de-sao-joao-batista': [
      {
        texto:
          'São João é o único santo cuja natividade a Igreja celebra, como as de Cristo e de Maria. Antigamente havia três Missas no seu dia, como no Natal: a primeira à noite, a segunda ao romper do dia e a terceira na hora Terça.',
        fonte: `${diretorio('225')}; ${guerangerDepoisPentecostes3('308')}`,
      },
      {
        texto:
          'Na noite de São João acendiam-se fogueiras por toda a cristandade, do Oriente ao Ocidente, e em muitos lugares o clero era convidado a benzer a lenha e lançar a primeira tocha. Em algumas regiões rolava-se uma roda em brasa pelas ladeiras, imagem do sol que começa a descer, segundo a palavra do Batista: "Ele deve crescer, e eu diminuir".',
        fonte: guerangerDepoisPentecostes3('309-311'),
      },
      {
        texto:
          'No Brasil, a fogueira de São João é armada por cada família diante de sua casa, como homenagem ao santo. É também ao pé da fogueira que se fazem os compadres e comadres de São João, laço levado a sério pelo povo.',
        fonte: cascudo('João', '406'),
      },
      {
        texto:
          'No fim do século XVI, o jesuíta Fernão Cardim contava que os índios das aldeias celebravam três festas com especial alegria, e a primeira era a das fogueiras de São João: as aldeias ardiam em fogos, e eles saltavam as fogueiras.',
        fonte: `${cardimNarrativa('59')}; ${cascudo('João', '404')}`,
      },
      {
        texto:
          'Na festa de São João, grupos enfeitados de capelas de folhagem iam em cortejo ao banho no rio, cantando "Capelinha de melão é de São João" e "Meu São João, eu vou me lavar".',
        fonte: `${cascudo('Capela', '191')}; ${cascudo('Banho', '102')}`,
      },
      {
        texto:
          'Diz o povo que São João dorme durante o seu dia. Se estivesse acordado e visse o clarão das fogueiras acesas em sua honra, não resistiria a descer do céu, e o mundo acabaria pelo fogo. Por isso se canta: "Acorda, João! João está dormindo, não acorda, não!".',
        fonte: cascudo('João', '404'),
        lenda: true,
      },
    ],
    'pedro-e-paulo': [
      {
        texto:
          'São Pedro é festejado como São João, em menor escala, com fogueiras e foguetes na véspera. Os pescadores o festejam por ter sido pescador, com Missas votivas e desfiles no mar.',
        fonte: cascudo('Pedro', '604'),
      },
      {
        texto:
          'No Nordeste, quem se chama Pedro pode ser "amarrado" no dia do seu santo: alguém lhe amarra uma fita no braço, e ele fica obrigado a dar um presente a quem o amarrou.',
        fonte: cascudo('Pedro', '604'),
      },
      {
        texto:
          'Na Bahia, a festa de São Pedro era promovida sobretudo pelos padres seculares e pelas viúvas, porque uma tradição popular diz que o santo ficou viúvo.',
        fonte: cascudo('Pedro', '604'),
        lenda: true,
      },
    ],
  },
  dias: {
    '06-04': [MASTROS_DE_JUNHO],
    '06-07': [TREZENA_DE_SANTO_ANTONIO],
    '06-08': [MASTROS_DE_JUNHO],
    '06-10': [TREZENA_DE_SANTO_ANTONIO],
    '06-12': [MASTROS_DE_JUNHO],
    '06-14': [BANDEIRAS_JUNINAS],
    '06-15': [MASTROS_DE_JUNHO],
    '06-16': [BANDEIRAS_JUNINAS],
    '06-17': [MASTROS_DE_JUNHO],
    '06-18': [BANDEIRAS_JUNINAS],
    '06-20': [MASTROS_DE_JUNHO],
    '06-23': [VESPERA_DE_SAO_JOAO],
    '06-25': [BANDEIRAS_JUNINAS],
    '06-26': [MASTROS_DE_JUNHO],
    '06-28': [VESPERA_DE_SAO_PEDRO],
  },
}
