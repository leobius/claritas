import { rosaryWalk } from '../content/learn/rosaryWalk'
import { PRAYERS, ROSARY_MYSTERIES } from '../prayers'
import { GUIDED_PRAYERS } from '../prayers/data/guiadas'
import { passagesOf, spokenStep } from '../prayers/spoken'
import { latinPassagesOf } from '../prayers/spokenLatin'
import { clipTexts } from '../rosary/clipTexts'
import { rosaryScript, type Line } from '../rosary/script'
import { SPECIALS } from '../specials'
import { wayOfTheCross } from '../viaSacra/way'

function guidedLines(): readonly (readonly Line[])[] {
  const guides = [...GUIDED_PRAYERS, ...SPECIALS.flatMap(({ guiadas }) => guiadas)]
  return guides.flatMap(({ id, passos }) => passos.flatMap(({ oracao, voz }, index) => (oracao && voz ? [spokenStep(id, index, oracao, voz).linhas] : [])))
}

export function everyReading(): readonly (readonly Line[])[] {
  return [
    ...ROSARY_MYSTERIES.map((set) => rosaryScript(rosaryWalk(set), set).linhas),
    ...[false, true].map((isShort) => wayOfTheCross(isShort).linhas),
    ...PRAYERS.flatMap(passagesOf).map(({ linhas }) => linhas),
    ...guidedLines(),
    ...PRAYERS.flatMap(latinPassagesOf).map((passage) => passage?.linhas ?? []),
  ]
}

export function everyClip(): Readonly<Record<string, readonly string[]>> {
  return Object.assign({}, ...everyReading().map(clipTexts))
}
