export interface AmbiencePlan {
  readonly silencio: boolean
}

export const PRAYER_PLAN: AmbiencePlan = { silencio: false }

const SILENCE_PLAN: AmbiencePlan = { silencio: true }
const SILENT_PARTS: ReadonlySet<string> = new Set(['oracao-eucaristica', 'consagracao', 'doxologia'])

export function massPlan(partId: string): AmbiencePlan {
  return SILENT_PARTS.has(partId) ? SILENCE_PLAN : PRAYER_PLAN
}
