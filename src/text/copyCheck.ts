const EMOJI = /\p{Extended_Pictographic}/u
const LOWER_CHURCH = /(^|[\s"(])(igreja|missa)([\s"),.;:?!]|$)/
const LONG_DASH = /[—–]/
const CURLY_QUOTES = /[“”‘’]/
const ELLIPSIS = /\.\.\.|…/
const CLICHES =
  /\b(incr[ií]ve(l|is)|impressionante|surpreendente|chocante|inacredit[áa]ve(l|is)|emocionante|inspirador(a|es|as)?|[ée]pic[oa]s?|jornada|supera[çc][ãa]o|literalmente|voc[êe] n[ãa]o vai acreditar|ningu[ée]m te conta|mudar? (a sua|sua) vida para sempre)\b/i
const UNEXPLAINED = /\b(sacristia|presbit[ée]rio|preceito|estado de gra[çc]a|vida religiosa|alcan[çc]ai)\b/i

export interface CopyLimits {
  readonly min?: number
  readonly max: number
}

export function copyLength(text: string): number {
  return [...text].length
}

export function copyProblems(text: string, limits: CopyLimits): readonly string[] {
  const size = copyLength(text)
  return [
    size < (limits.min ?? 1) || size > limits.max ? `tem ${size} caracteres (de ${limits.min ?? 1} a ${limits.max})` : '',
    text !== text.trim() || /\s{2,}/.test(text) ? 'tem espaço sobrando' : '',
    EMOJI.test(text) ? 'tem emoji' : '',
    LOWER_CHURCH.test(text) ? 'escreve Igreja ou Missa com minúscula' : '',
    LONG_DASH.test(text) ? 'tem travessão' : '',
    CURLY_QUOTES.test(text) ? 'tem aspas curvas' : '',
    ELLIPSIS.test(text) ? 'tem reticências' : '',
    CLICHES.test(text) ? `usa chavão: ${text.match(CLICHES)?.[0]}` : '',
    UNEXPLAINED.test(text) ? `usa palavra que pede explicação: ${text.match(UNEXPLAINED)?.[0]}` : '',
  ]
    .filter(Boolean)
    .map((problem) => `${problem}: "${text}"`)
}
