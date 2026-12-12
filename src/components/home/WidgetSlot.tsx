import type { ReactNode } from 'react'
import type { LiturgicalDay } from '../../liturgy/types'
import type { WidgetId } from '../../storage/preferences'
import { ChantOfDayWidget } from './ChantOfDayWidget'
import { DevotionWidget } from './DevotionWidget'
import { LiturgicalDayWidget } from './LiturgicalDayWidget'
import { NextFeastWidget } from './NextFeastWidget'
import { NovenasWidget } from './NovenasWidget'
import { PrayerOfDayWidget } from './PrayerOfDayWidget'
import { PrayTodayWidget } from './PrayTodayWidget'
import { ReflectionWidget } from './ReflectionWidget'
import { SaintOfDayWidget } from './SaintOfDayWidget'

const COMPONENTS: Readonly<Record<WidgetId, (props: { readonly day: LiturgicalDay }) => ReactNode>> = {
  'dia-liturgico': LiturgicalDayWidget,
  'canto-do-dia': ChantOfDayWidget,
  devocao: DevotionWidget,
  'rezar-hoje': PrayTodayWidget,
  reflexao: ReflectionWidget,
  novenas: NovenasWidget,
  'oracao-do-dia': PrayerOfDayWidget,
  'proxima-festa': NextFeastWidget,
  'santo-do-dia': SaintOfDayWidget,
}

export function WidgetSlot({ id, day }: { readonly id: WidgetId; readonly day: LiturgicalDay }) {
  const Component = COMPONENTS[id]
  return <Component day={day} />
}
