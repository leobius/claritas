import { anchorsFor } from './anchors'
import { addDays, sundayOnOrAfter, utc, weekday } from './dates'
import type { Celebration } from './types'

export interface DatedCelebration {
  readonly date: Date
  readonly celebration: Celebration
}

function holyFamily(year: number): Date {
  const sunday = sundayOnOrAfter(utc(year, 12, 26))
  return sunday.getUTCDate() <= 31 && sunday.getUTCMonth() === 11 ? sunday : utc(year, 12, 30)
}

// No Brasil vai para o domingo seguinte; se 1º/11 é sábado, fica no dia, porque o domingo é de Finados.
function allSaints(year: number): Date {
  const first = utc(year, 11, 1)
  return weekday(first) === 6 ? first : sundayOnOrAfter(first)
}

export function movableCelebrations(year: number): readonly DatedCelebration[] {
  const a = anchorsFor(year)
  const e = a.easter
  const at = (date: Date, celebration: Celebration): DatedCelebration => ({ date, celebration })
  const familyDate = holyFamily(year)
  return [
    at(a.epiphany, { id: 'epifania', name: 'Epifania do Senhor', rank: 'solenidade', color: 'branco', kind: 'senhor', precedence: 2 }),
    at(a.baptism, { id: 'batismo-do-senhor', name: 'Batismo do Senhor', rank: 'festa', color: 'branco', kind: 'senhor' }),
    at(a.ashWednesday, { id: 'quarta-feira-de-cinzas', name: 'Quarta-feira de Cinzas', rank: 'solenidade', color: 'roxo', kind: 'tempo', precedence: 2 }),
    at(a.palmSunday, { id: 'domingo-de-ramos', name: 'Domingo de Ramos e da Paixão do Senhor', rank: 'solenidade', color: 'vermelho', kind: 'tempo', precedence: 2 }),
    at(a.holyThursday, { id: 'quinta-feira-santa', name: 'Quinta-feira Santa', rank: 'solenidade', color: 'branco', kind: 'tempo', precedence: 1 }),
    at(addDays(e, -2), { id: 'sexta-feira-santa', name: 'Sexta-feira da Paixão do Senhor', rank: 'solenidade', color: 'vermelho', kind: 'tempo', precedence: 1 }),
    at(addDays(e, -1), { id: 'sabado-santo', name: 'Sábado Santo', rank: 'solenidade', color: 'roxo', kind: 'tempo', precedence: 1 }),
    at(e, { id: 'pascoa', name: 'Domingo da Páscoa da Ressurreição do Senhor', rank: 'solenidade', color: 'branco', kind: 'senhor', precedence: 1 }),
    at(addDays(e, 7), { id: 'divina-misericordia', name: '2º Domingo da Páscoa, da Divina Misericórdia', rank: 'solenidade', color: 'branco', kind: 'senhor', precedence: 2 }),
    at(addDays(e, 42), { id: 'ascensao', name: 'Ascensão do Senhor', rank: 'solenidade', color: 'branco', kind: 'senhor', precedence: 2 }),
    at(a.pentecost, { id: 'pentecostes', name: 'Domingo de Pentecostes', rank: 'solenidade', color: 'vermelho', kind: 'senhor', precedence: 2 }),
    at(addDays(e, 50), { id: 'maria-mae-da-igreja', name: 'Bem-aventurada Virgem Maria, Mãe da Igreja', rank: 'memoria', color: 'branco', kind: 'maria' }),
    at(addDays(e, 56), { id: 'santissima-trindade', name: 'Santíssima Trindade', rank: 'solenidade', color: 'branco', kind: 'senhor' }),
    at(addDays(e, 60), { id: 'corpus-christi', name: 'Santíssimo Corpo e Sangue de Cristo', rank: 'solenidade', color: 'branco', kind: 'senhor' }),
    at(addDays(e, 68), { id: 'sagrado-coracao', name: 'Sagrado Coração de Jesus', rank: 'solenidade', color: 'branco', kind: 'senhor' }),
    at(addDays(e, 69), { id: 'imaculado-coracao', name: 'Imaculado Coração de Maria', rank: 'memoria', color: 'branco', kind: 'maria' }),
    at(sundayOnOrAfter(utc(year, 6, 28)), { id: 'pedro-e-paulo', name: 'São Pedro e São Paulo, apóstolos', rank: 'solenidade', color: 'vermelho', kind: 'santo' }),
    at(sundayOnOrAfter(utc(year, 8, 15)), { id: 'assuncao', name: 'Assunção de Nossa Senhora', rank: 'solenidade', color: 'branco', kind: 'maria' }),
    at(allSaints(year), { id: 'todos-os-santos', name: 'Todos os Santos', rank: 'solenidade', color: 'branco', kind: 'santo' }),
    at(a.christTheKing, { id: 'cristo-rei', name: 'Nosso Senhor Jesus Cristo, Rei do Universo', rank: 'solenidade', color: 'branco', kind: 'senhor' }),
    at(familyDate, { id: 'sagrada-familia', name: 'Sagrada Família de Jesus, Maria e José', rank: 'festa', color: 'branco', kind: 'senhor', precedence: weekday(familyDate) === 0 ? 5 : 7 }),
  ]
}
