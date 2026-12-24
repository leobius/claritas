export type Speaker = 'ele' | 'ela'
export type Voice = Speaker | 'latim' | 'latim-responde'

export const isLatin = (clipe: string): boolean => clipe.startsWith('latim-')

export function voiceOf(clipe: string): Voice {
  if (isLatin(clipe)) return clipe.endsWith('-responde') ? 'latim-responde' : 'latim'
  return /-(?:responde|ela)(?:-\d+)?$/.test(clipe) ? 'ela' : 'ele'
}
