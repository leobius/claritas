const ENDINGS = 'com|net|org|br|info|app|io|xyz|link|site|online|shop|store|club|live|top|vip|bet|page|dev|gg|ly|biz'

const ADDRESS = /https?:|www\.|[\p{L}\d-]{1,63}\.\p{L}{2,}\//iu
const HANDLE = /@[\p{L}\d_]{2,}/u
const DOMAIN = new RegExp(`[\\p{L}\\d-]{2,63}\\.(?:${ENDINGS}|${ENDINGS.toUpperCase()})(?![\\p{L}\\d])`, 'u')

const YEAR = '(?:19|20)\\d{2}'
const DAY_AND_MONTH = '(?:0?[1-9]|[12]\\d|3[01])[./-](?:0?[1-9]|1[0-2])'
const DATES = new RegExp(`(?<!\\d)(?:${DAY_AND_MONTH}[./-](?:${YEAR}|\\d{2})|${YEAR} ?[-–/] ?${YEAR})(?!\\d)`, 'gu')
const DATES_WITHOUT_YEAR = /(?<![\d./])(?:0?[1-9]|[12]\d|3[01])[./](?:0?[1-9]|1[0-2])(?![./]?\d)/gu
const PHONE = /\d(?:[ ().\-–_/*|]*\d){7,}/u

export function hasContact(text: string): boolean {
  const plain = text.normalize('NFKC')
  const withoutDates = plain.replace(DATES, ' x ').replace(DATES_WITHOUT_YEAR, ' x ')
  return ADDRESS.test(plain) || HANDLE.test(plain) || DOMAIN.test(plain) || PHONE.test(withoutDates)
}
