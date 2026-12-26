import { useApp } from '../../app/context'
import { prayerPage } from '../../prayers/pages'
import type { Prayer } from '../../prayers/types'
import { PaintedTiles } from '../painted/PaintedTiles'

export function PrayerTiles({ prayers }: { readonly prayers: readonly Prayer[] }) {
  const { open } = useApp()
  const tiles = prayers.flatMap((prayer) => {
    const page = prayerPage(prayer)
    if (!page) return []
    const { id } = prayer
    return [{ id, art: page.art, cor: page.cor, rotulo: page.rotulo, titulo: page.nome, onOpen: () => open({ kind: 'oracao', id }) }]
  })
  return <PaintedTiles tiles={tiles} />
}
