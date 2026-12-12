const GUERANGER = 'Dom Prosper Guéranger, O Ano Litúrgico (The Liturgical Year, trad. inglesa)'

const GUERANGER_CONTINUACAO =
  'Dom Prosper Guéranger e continuadores, O Ano Litúrgico (The Liturgical Year, trad. inglesa)'

const EDITORA = 'Stanbrook / Londres, Burns & Oates'

const EDITORA_DUBLIN = 'Stanbrook / Londres, Burns & Oates / Dublin, James Duffy'

export const guerangerTempoPascal2 = (paginas: string): string =>
  `${GUERANGER}, vol. Paschal Time II, ${EDITORA}, 1910, p. ${paginas}. https://archive.org/details/V08TheLiturgicalYear`

export const guerangerTempoPascal3 = (paginas: string): string =>
  `${GUERANGER}, vol. Paschal Time III, 3.ª ed., ${EDITORA}, 1909, p. ${paginas}. https://archive.org/details/V09TheLiturgicalYear`

export const guerangerDepoisPentecostes1 = (paginas: string): string =>
  `${GUERANGER_CONTINUACAO}, vol. Time after Pentecost I, 2.ª ed., ${EDITORA_DUBLIN}, 1901, p. ${paginas}. https://archive.org/details/V10TheLiturgicalYear`

export const guerangerDepoisPentecostes3 = (paginas: string): string =>
  `${GUERANGER_CONTINUACAO}, vol. Time after Pentecost III, 2.ª ed., ${EDITORA_DUBLIN}, 1900, p. ${paginas}. https://archive.org/details/V12TheLiturgicalYear`

export const guerangerDepoisPentecostes4 = (paginas: string): string =>
  `${GUERANGER_CONTINUACAO}, vol. Time after Pentecost IV, ${EDITORA_DUBLIN}, 1901, p. ${paginas}. https://archive.org/details/V13TheLiturgicalYear`

export const cardimNarrativa = (paginas: string): string =>
  `Fernão Cardim, Narrativa epistolar de uma viagem e missão jesuítica pela Bahia, Ilhéus, Porto Seguro, Pernambuco, Espírito Santo, Rio de Janeiro, S. Vicente (S. Paulo), etc., desde o anno de 1583 ao de 1590, Lisboa, Imprensa Nacional, 1847, p. ${paginas}. https://archive.org/details/narrativaepisto00unkngoog`
