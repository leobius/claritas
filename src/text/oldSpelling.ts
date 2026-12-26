import { fold } from './fold'

export function foldSpelling(text: string): string {
  return fold(text)
    .replace(/[cp](?=[ct])/g, '')
    .replace(/nn/g, 'n')
    .replace(/quot/g, 'cot')
}
