import { PRAYERS } from '../prayers'
import { NOVENAS } from '../prayers/data/novenas'

const WITHOUT_VOICE: ReadonlySet<string> = new Set(['ladainha-de-nossa-senhora'])

const RECORDED_NOVENAS = new Set(NOVENAS.map(({ id }) => id))

export const SPOKEN_PRAYERS = PRAYERS.filter(({ id, categoria }) => !WITHOUT_VOICE.has(id) && (categoria !== 'novenas' || RECORDED_NOVENAS.has(id)))
