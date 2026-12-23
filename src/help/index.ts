import { HELP_LINES } from './lines'
import type { HelpLine, HelpLineId } from './types'

export { HELP_LINES }

export function helpLine(id: HelpLineId): HelpLine | undefined {
  return HELP_LINES.find((line) => line.id === id)
}

export function callLink(line: HelpLine): string {
  return `tel:${line.telefone.replace(/\D/g, '')}`
}
