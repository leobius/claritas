export interface LyricLine {
  readonly la: string
  readonly pt: string
}

export interface ChantLyrics {
  readonly slug: string
  readonly palavra: { readonly latim: string; readonly sentido: string }
  readonly estrofes: readonly (readonly LyricLine[])[]
  readonly fonte: string
  readonly nota?: string
}
