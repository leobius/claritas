const PLACES_IN_BIBLE: Readonly<Record<string, string>> = {
  'Gn 49,29-32; 50,15-26a': '49,29-33; 50,15-26',
  'Tb 1,3; 2,1a-8': '1,1-3; 2,1-8',
  'Tb 2,9-14': '2,10-23',
  'Tb 3,1-11a.16-17a': '3,1-13.24-25',
  'Tb 6,10-11; 7,1bcde.9-17; 8,4-9a': '6,10-11; 7,1.9-20; 8,4-10',
  'Tb 11,5-17': '11,5-19',
  'Tb 13,2.3-4a.6.7.10': '13,1-2.3-4.6-8.9.12',
  'Tb 13,2.6.7.10': '13,1-2.6-8.9.12',
  'Est 4,17': '14,1.3-5.12-14',
  '1Mc 1,10-15.41-43.54-57.62-64': '1,11-15.41-43.54-57.62-64',
  'Jó 42,1-3.5-6.12-16': '42,1-3.5-6.12-17',
  'Sl 11(12),2-3.4-5.7-8': '11,2-3.4-5.7-9',
  'Sl 59(60),3.4-5.12-13': '59,3.4-5.12-14',
  'Is 63,16b-17.19b; 64,2-7': '63,16-17; 64,1.3-8',
  'Os 14,2-10': '14,1-9',
}

const PSALM_SHIFTS: Readonly<Record<string, number>> = {
  '9B(10)': 21,
  '113B(115)': 8,
  '115(116B)': -9,
  '147(147B)': -11,
}

const ONE_CHAPTER = ['Ab', 'Fm', '2Jo', '3Jo', 'Jd']

export interface ChapterInBible {
  readonly chapter: number
  readonly shift: number
}

export function chapterInBible(written: string): ChapterInBible {
  return { chapter: Number.parseInt(written, 10), shift: PSALM_SHIFTS[written] ?? 0 }
}

export function placeInBible(book: string, place: string): string {
  if (ONE_CHAPTER.includes(book)) return `1,${place}`
  return PLACES_IN_BIBLE[`${book} ${place}`] ?? place
}

export function isRenumbered(book: string, place: string): boolean {
  if (`${book} ${place}` in PLACES_IN_BIBLE) return true
  return place.split(';').some((section) => section.trim().split(',')[0] in PSALM_SHIFTS)
}

export const RENUMBERED_CITATIONS: readonly string[] = Object.keys(PLACES_IN_BIBLE)
