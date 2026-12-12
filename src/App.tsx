import { useState } from 'react'
import { Calendar } from './components/Calendar'
import { DayCardDialog } from './components/DayCardDialog'
import { fromIsoKey, todayKey as computeTodayKey } from './liturgy/dates'
import type { MonthRef } from './liturgy/month'
import type { LiturgicalDay } from './liturgy/types'

function monthOf(key: string): MonthRef {
  const date = fromIsoKey(key)
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 }
}

export default function App() {
  const [todayKey] = useState(() => computeTodayKey())
  const [month, setMonth] = useState<MonthRef>(() => monthOf(todayKey))
  const [selected, setSelected] = useState<LiturgicalDay | null>(null)

  return (
    <main className="app">
      <p className="app-mark">Missário · Ordo do dia</p>
      <Calendar
        month={month}
        todayKey={todayKey}
        onChangeMonth={setMonth}
        onToday={() => setMonth(monthOf(todayKey))}
        onSelectDay={setSelected}
      />
      <DayCardDialog day={selected} onClose={() => setSelected(null)} />
    </main>
  )
}
