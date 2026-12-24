import { fold } from '../text/fold'

const FAMILY = '(pai|mae|padrasto|madrasta|namorado|namorada|marido|esposa|tio|tia|primo|irmao|avo)'

const CALLS: readonly RegExp[] = [
  /\bsuicid/,
  /\bmorrer\b/,
  /\bme mata/,
  /\b(sumir|desaparecer|nao existir)\b/,
  /\bnao (quero|queria|consigo|aguento) (mais )?(viver|existir|acordar|continuar|nada)\b/,
  /\bnao aguento\b/,
  /\b(cansei|cansad[oa]|vontade|sem vontade|desisti|desistir) (de|da) (viver|vida)\b/,
  /\b(tirar|acabar com) (a )?(minha )?(propria )?vida\b/,
  /\bacabar com tudo\b/,
  /\bme (cort|machuc|feri)/,
  /\bautomutil/,
  /\bdepress/,
  /\babus/,
  /\bassedi/,
  /\bassedio/,
  /\bestupr/,
  /\bviolen/,
  /\bagred|\bagress/,
  /\bapanh(o|ei|ava|ando)\b/,
  /\bme (bate|batem|bateu|bateram|forcou|forca|forcaram|ameaca|ameacou|ameacam)\b/,
  /\bbate(m|u|ram)? em mim\b/,
  new RegExp(`\\bmedo d[aeo] (meu|minha) ${FAMILY}\\b`),
]

export function isCallForHelp(query: string): boolean {
  const text = fold(query).replace(/[^a-z0-9]+/g, ' ')
  return CALLS.some((call) => call.test(text))
}
