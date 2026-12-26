import { useApp } from '../../app/context'
import { largeMysteryArt } from '../../content/learn/mysteryArt'
import { fromIsoKey } from '../../liturgy/dates'
import { mysteriesForWeekday, ROSARY_MYSTERIES } from '../../prayers'
import { PRAYER_ART } from '../../prayers/art'
import { guidedPrayerForNow } from '../../prayers/data/guiadas'
import { stationArt, WAY_COVER } from '../../viaSacra/art'
import { PaintedTiles } from '../painted/PaintedTiles'

export function PrayTiles() {
  const { open, todayKey } = useApp()
  const mysteries = mysteriesForWeekday(fromIsoKey(todayKey).getUTCDay()) ?? ROSARY_MYSTERIES[0]
  const guided = guidedPrayerForNow()
  return (
    <PaintedTiles
      name="pray-tiles"
      tiles={[
        { id: 'terco', art: largeMysteryArt(mysteries.id, 0) ?? PRAYER_ART['agradecimento-do-terco'], rotulo: `Hoje: ${mysteries.nome.toLowerCase()}`, titulo: 'Rezar o terço', onOpen: () => open({ kind: 'terco' }) },
        { id: 'guiada', art: PRAYER_ART[guided], rotulo: 'Passo a passo', titulo: 'Manhã e noite', onOpen: () => open({ kind: 'guiada', id: guided }) },
        { id: 'via-sacra', art: stationArt(WAY_COVER), rotulo: 'O caminho da cruz', titulo: 'Via-Sacra', onOpen: () => open({ kind: 'via-sacra' }) },
      ]}
    />
  )
}
