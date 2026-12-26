import { bookName } from '../missal/lectionary/citation'

export interface BibleBook {
  readonly id: string
  readonly chapters: number
}

export interface BookGroup {
  readonly id: string
  readonly title: string
  readonly line: string
  readonly books: readonly BibleBook[]
}

export type TestamentId = 'antigo' | 'novo'

export interface Testament {
  readonly id: TestamentId
  readonly title: string
  readonly groups: readonly BookGroup[]
}

export interface BiblePlace {
  readonly book: string
  readonly chapter: number
}

const PSALMS = 'Sl'

function booksOf(list: string): readonly BibleBook[] {
  return list.split(' ').map((item) => {
    const [, id, chapters] = /^(\d?\D+)(\d+)$/.exec(item) ?? []
    return { id, chapters: Number(chapters) }
  })
}

export const TESTAMENTS: readonly Testament[] = [
  {
    id: 'antigo',
    title: 'Antigo Testamento',
    groups: [
      { id: 'pentateuco', title: 'Pentateuco', line: 'Os cinco primeiros livros da Bíblia.', books: booksOf('Gn50 Ex40 Lv27 Nm36 Dt34') },
      {
        id: 'historicos',
        title: 'Históricos',
        line: 'Da entrada na terra prometida ao tempo dos Macabeus.',
        books: booksOf('Js24 Jz21 Rt4 1Sm31 2Sm24 1Rs22 2Rs25 1Cr29 2Cr36 Esd10 Ne13 Tb14 Jt16 Est16 1Mc16 2Mc15'),
      },
      { id: 'sapienciais', title: 'Sapienciais', line: 'Poesia, oração e sabedoria.', books: booksOf('Jó42 Sl150 Pr31 Ecl12 Ct8 Sb19 Eclo51') },
      {
        id: 'profeticos',
        title: 'Proféticos',
        line: 'Os livros dos profetas, com Lamentações e Baruc.',
        books: booksOf('Is66 Jr52 Lm5 Br6 Ez48 Dn14 Os14 Jl4 Am9 Ab1 Jn4 Mq7 Na3 Hab3 Sf3 Ag2 Zc14 Ml3'),
      },
    ],
  },
  {
    id: 'novo',
    title: 'Novo Testamento',
    groups: [
      { id: 'evangelhos', title: 'Evangelhos', line: 'A vida, a morte e a ressurreição de Jesus.', books: booksOf('Mt28 Mc16 Lc24 Jo21') },
      { id: 'atos', title: 'Atos', line: 'Os primeiros anos da Igreja.', books: booksOf('At28') },
      {
        id: 'cartas',
        title: 'Cartas',
        line: 'As cartas dos apóstolos às primeiras comunidades cristãs.',
        books: booksOf('Rm16 1Cor16 2Cor13 Gl6 Ef6 Fl4 Cl4 1Ts5 2Ts3 1Tm6 2Tm4 Tt3 Fm1 Hb13 Tg5 1Pd5 2Pd3 1Jo5 2Jo1 3Jo1 Jd1'),
      },
      { id: 'apocalipse', title: 'Apocalipse', line: 'O último livro da Bíblia.', books: booksOf('Ap22') },
    ],
  },
]

export const BOOKS: readonly BibleBook[] = TESTAMENTS.flatMap(({ groups }) => groups.flatMap(({ books }) => books))

export function bookById(id: string): BibleBook | undefined {
  return BOOKS.find((book) => book.id === id)
}

export function testamentOf(id: string): Testament {
  return TESTAMENTS.find(({ groups }) => groups.some(({ books }) => books.some((book) => book.id === id))) ?? TESTAMENTS[0]
}

export function bookTitle(id: string): string {
  return id === PSALMS ? 'Salmos' : bookName(id)
}

export function chapterTitle({ book, chapter }: BiblePlace): string {
  return bookById(book)?.chapters === 1 ? bookTitle(book) : `${bookName(book)} ${chapter}`
}

export function placeId({ book, chapter }: BiblePlace): string {
  return `${book} ${chapter}`
}

export function placeOf(id: string): BiblePlace | undefined {
  const [, name, number] = /^(\S+) (\d+)$/.exec(id) ?? []
  const book = bookById(name)
  const chapter = Number(number)
  return book && chapter >= 1 && chapter <= book.chapters ? { book: book.id, chapter } : undefined
}

export interface Neighbors {
  readonly previous: BiblePlace | undefined
  readonly next: BiblePlace | undefined
}

export function neighbors({ book, chapter }: BiblePlace): Neighbors {
  const index = BOOKS.findIndex(({ id }) => id === book)
  const [before, current, after] = [BOOKS[index - 1], BOOKS[index], BOOKS[index + 1]]
  const lastBefore = before && { book: before.id, chapter: before.chapters }
  const firstAfter = after && { book: after.id, chapter: 1 }
  return {
    previous: chapter > 1 ? { book, chapter: chapter - 1 } : lastBefore,
    next: chapter < current.chapters ? { book, chapter: chapter + 1 } : firstAfter,
  }
}
