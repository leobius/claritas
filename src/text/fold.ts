/** Minúsculas e sem acentos, para comparar textos em buscas. */
export function fold(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}
