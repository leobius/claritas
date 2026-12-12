import type { Costume } from '../types'

export interface MonthTraditions {
  readonly celebracoes: Readonly<Record<string, readonly Costume[]>>
  readonly dias: Readonly<Record<string, readonly Costume[]>>
}

const GUERANGER = 'Dom Prosper Guéranger, O Ano Litúrgico (The Liturgical Year, trad. inglesa de Dom Laurence Shepherd)'

export const guerangerAdvento = (paginas: string): string =>
  `${GUERANGER}, vol. Advent, 2.ª ed., Dublin, James Duffy, 1870, p. ${paginas}. https://archive.org/details/V01TheLiturgicalYear`

export const guerangerNatal1 = (paginas: string): string =>
  `${GUERANGER}, vol. Christmas I, 3.ª ed., Stanbrook / Londres, Burns & Oates, p. ${paginas}. https://archive.org/details/V02TheLiturgicalYear`

export const guerangerNatal2 = (paginas: string): string =>
  `${GUERANGER}, vol. Christmas II, 3.ª ed., Stanbrook / Londres, Burns & Oates, 1904, p. ${paginas}. https://archive.org/details/V03TheLiturgicalYear`

export const ritual = (titulo: string, paginas: string): string =>
  `Rituale Romanum, editio juxta typicam Vaticanam, Malines, H. Dessain / Benziger, 1927, Appendix, "${titulo}", p. ${paginas}. https://archive.org/details/ritualeromanumpa0000unse`

export const diretorio = (numero: string): string =>
  `Congregação para o Culto Divino e a Disciplina dos Sacramentos, Diretório sobre a piedade popular e a liturgia (2001), n. ${numero}. https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html`

export const cascudo = (verbete: string, paginas: string): string =>
  `Luís da Câmara Cascudo, Dicionário do Folclore Brasileiro, 6.ª ed., Belo Horizonte, Itatiaia / São Paulo, Edusp, 1988, verbete "${verbete}", p. ${paginas}. https://archive.org/details/cascudo-1988-dicionario-do-folclore-brasileiro-ocr`

export const MARTIROLOGIO_NATAL =
  'The Roman Martyrology, tradução inglesa da edição romana de 1914, Baltimore, John Murphy, 1916, 25 de dezembro, p. 395-396. https://archive.org/details/romanmartyrology00cathuoft'

export const MCKNIGHT_NICOLAU =
  'George H. McKnight, St. Nicholas: His Legend and His Role in the Christmas Celebration and Other Popular Customs, Nova York, Putnam, 1917, p. 6-7. https://www.gutenberg.org/ebooks/42969'

export const LEGENDA_AUREA_NICOLAU =
  'Jacopo de Varazze, Legenda Áurea, "A vida de São Nicolau", trad. inglesa de William Caxton (1483), ed. F. S. Ellis, Temple Classics, 1900, vol. 2. https://sourcebooks.fordham.edu/basis/goldenlegend/GL-vol2-nicholas.asp'
