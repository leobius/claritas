const GUERANGER = 'Dom Prosper Guéranger, O Ano Litúrgico (The Liturgical Year, trad. inglesa de Dom Laurence Shepherd)'

const EDITORA = 'Stanbrook / Londres, Burns & Oates'

export const guerangerSeptuagesima = (paginas: string): string =>
  `${GUERANGER}, vol. Septuagesima, 3.ª ed., ${EDITORA}, 1909, p. ${paginas}. https://archive.org/details/V04TheLiturgicalYear`

export const guerangerQuaresma = (paginas: string): string =>
  `${GUERANGER}, vol. Lent, ${EDITORA}, 1912, p. ${paginas}. https://archive.org/details/V05TheLiturgicalYear`

export const guerangerPaixao = (paginas: string): string =>
  `${GUERANGER}, vol. Passiontide and Holy Week, ${EDITORA}, 1911, p. ${paginas}. https://archive.org/details/V06TheLiturgicalYear`

export const guerangerPascoa1 = (paginas: string): string =>
  `${GUERANGER}, vol. Paschal Time I, 3.ª ed., ${EDITORA}, 1908, p. ${paginas}. https://archive.org/details/V07TheLiturgicalYear`

export const guerangerPascoa2 = (paginas: string): string =>
  `${GUERANGER}, vol. Paschal Time II, ${EDITORA}, 1910, p. ${paginas}. https://archive.org/details/V08TheLiturgicalYear`

export const ritualTitulo = (secao: string, titulo: string, paginas: string): string =>
  `Rituale Romanum, editio juxta typicam Vaticanam, Malines, H. Dessain / Benziger, 1927, ${secao}, "${titulo}", p. ${paginas}. https://archive.org/details/ritualeromanumpa0000unse`
