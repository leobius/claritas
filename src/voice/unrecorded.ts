import { PRAYERS } from '../prayers'

const WITHOUT_VOICE: ReadonlySet<string> = new Set(['ladainha-de-nossa-senhora'])

export const SPOKEN_PRAYERS = PRAYERS.filter(({ id }) => !WITHOUT_VOICE.has(id))
