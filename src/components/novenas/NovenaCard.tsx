import type { Novena } from '../../novenas/types'
import { PaintedTile } from '../painted/PaintedTiles'

interface Props {
  readonly novena: Novena
  readonly label: string
  readonly onOpen: () => void
}

export function NovenaCard({ novena: { id, titulo, imagens, cor }, label, onOpen }: Props) {
  return <PaintedTile id={id} art={imagens.capa} cor={cor} rotulo={label} titulo={titulo} onOpen={onOpen} />
}
