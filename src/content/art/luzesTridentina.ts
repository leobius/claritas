import type { ArtLight } from './luzes'

export const TRIDENTINA_LIGHTS: Readonly<Record<string, ArtLight>> = {
  'missa-brasil': { foco: [38, 38], luz: ['#ffcda8', '#e4d6b6', '#bedaf8'] },
  'missa-canon': { foco: [62, 27], luz: ['#ffc6b5', '#ecd3bc', '#d1dcb5'] },
  'missa-capa': { foco: [42, 78], luz: ['#eed2c1', '#d1d6f1', '#e4d2e5'] },
  'missa-catecumenos': { foco: [62, 42], luz: ['#f7cec2', '#f0d2b9', '#dad9be'] },
  'missa-comunhao': { foco: [52, 52], luz: ['#f8cfba', '#f3cfca', '#e8d4c2'] },
  'missa-finais': { foco: [48, 72], luz: ['#eed3b4', '#cdd7f1', '#e1d2e6'] },
  'missa-ofertorio': { foco: [45, 45], luz: ['#ffc8af', '#ebd5aa', '#cdddba'] },
  'missa-pe-do-altar': { foco: [50, 50], luz: ['#fbcfb0', '#ded8b4', '#c7ddc5'] },
  'missa-silencio': { foco: [45, 62], luz: ['#eed3ba', '#d8d9bf', '#c7ddcc'] },
}
