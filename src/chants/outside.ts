export interface OutsideSong {
  readonly titulo: string
  readonly sentido: string
  readonly url: string
}

const VIDEO = 'https://www.youtube.com/watch?v='

export const FRISINA: readonly OutsideSong[] = [
  { titulo: 'Vergine delle lacrime', sentido: '"Virgem das lágrimas", a Nossa Senhora', url: `${VIDEO}40yMOqKGz7k` },
  { titulo: 'Eccomi', sentido: '"Eis-me aqui", o sim de quem Deus chama', url: `${VIDEO}N0whspjAyhw` },
  { titulo: 'Miserere', sentido: '"Tende piedade", um pedido de perdão', url: `${VIDEO}J7RXL24Ny7I` },
]
