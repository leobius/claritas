import type { Novena } from '../../novenas/types'
import { NovenaPicture } from './NovenaPicture'

export function NovenaSign({ novena: { sinal, imagens } }: { readonly novena: Novena }) {
  return (
    <>
      <NovenaPicture image={imagens.simbolo} />
      <h2>{sinal.titulo}</h2>
      <p>{sinal.texto}</p>
    </>
  )
}
