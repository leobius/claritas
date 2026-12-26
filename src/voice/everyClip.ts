import { rosaryWalk } from '../content/learn/rosaryWalk'
import { PRAYER_RECORDINGS, recordedPrayer } from '../gospel'
import { ROSARY_MYSTERIES } from '../prayers'
import { GUIDED_PRAYERS } from '../prayers/data/guiadas'
import { passagesOf, spokenStep, spokenTexts } from '../prayers/spoken'
import { latinPassagesOf } from '../prayers/spokenLatin'
import { isPartOfClip } from '../rosary/clipOf'
import { clipTexts } from '../rosary/clipTexts'
import { WORDINGS } from '../rosary/latin'
import { rosaryScript, type Line, type Script } from '../rosary/script'
import { recordedClip, SPECIALS } from '../specials'
import { wayOfTheCross } from '../viaSacra/way'
import { SPOKEN_PRAYERS } from './unrecorded'

function guidedLines(): readonly (readonly Line[])[] {
  const guides = [...GUIDED_PRAYERS, ...SPECIALS.flatMap(({ guiadas }) => guiadas)]
  return guides.flatMap(({ id, passos }) => passos.flatMap(({ oracao, voz }, index) => (oracao && voz ? [spokenStep(id, index, oracao, voz).linhas] : [])))
}

function specialLines(): readonly (readonly Line[])[] {
  return SPECIALS.flatMap(({ gravacoes }) => Object.values(gravacoes)).map((texto) => spokenTexts([texto], recordedClip)?.linhas ?? [])
}

function gospelLines(): readonly (readonly Line[])[] {
  return Object.values(PRAYER_RECORDINGS).map((texto) => spokenTexts([texto], recordedPrayer)?.linhas ?? [])
}

const toRecord = ({ linhas }: Script) => linhas.filter(({ clipe }) => !isPartOfClip(clipe))

export function everyReading(): readonly (readonly Line[])[] {
  return [
    ...ROSARY_MYSTERIES.map((set) => rosaryScript(rosaryWalk(set), set).linhas),
    ...ROSARY_MYSTERIES.map((set) => toRecord(rosaryScript(rosaryWalk(set), set, undefined, WORDINGS.latim))),
    ...[false, true].map((isShort) => wayOfTheCross(isShort).linhas),
    ...SPOKEN_PRAYERS.flatMap(passagesOf).map(({ linhas }) => linhas),
    ...guidedLines(),
    ...specialLines(),
    ...gospelLines(),
    ...SPOKEN_PRAYERS.flatMap(latinPassagesOf).map((passage) => passage?.linhas ?? []),
  ]
}

export function everyClip(): Readonly<Record<string, readonly string[]>> {
  return Object.assign({}, ...everyReading().map(clipTexts))
}
