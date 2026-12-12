import { useState } from 'react'
import { Calendar } from './components/Calendar'
import { ComingSoon } from './components/ComingSoon'
import { DayCardDialog } from './components/DayCardDialog'
import { SaintPage } from './components/SaintPage'
import { SaintsList } from './components/SaintsList'
import { TabBar, type Tab } from './components/TabBar'
import { fromIsoKey, todayKey as computeTodayKey } from './liturgy/dates'
import type { MonthRef } from './liturgy/month'
import type { LiturgicalDay } from './liturgy/types'
import { saintById } from './saints'

function monthOf(key: string): MonthRef {
  const date = fromIsoKey(key)
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 }
}

const PLANNED: Readonly<Record<Exclude<Tab, 'calendario' | 'santos'>, { title: string; intro: string; items: string[] }>> = {
  missario: {
    title: 'Missário',
    intro: 'Para ler antes da Missa, acompanhar a liturgia do dia e anotar o que ficou no coração.',
    items: [
      'A liturgia do dia: tempo, cor, celebração e ciclo de leituras',
      'Preparar-se: o que fazer antes de sair de casa e ao chegar na igreja',
      'Caderno da Missa: anotações de antes, durante e depois',
      'A Missa tridentina: o calendário e o Ordinário de 1962',
    ],
  },
  aprender: {
    title: 'Aprender',
    intro: 'Uma catequese do zero, para quem nunca entrou numa igreja católica e quer aprender a tradição.',
    items: [
      'A Missa parte por parte: o que acontece, o que se responde, quando ficar de pé, sentar e ajoelhar',
      'O ano litúrgico e as cores',
      'Como rezar o terço e o rosário',
      'O que é uma novena e como fazer',
      'Os sacramentos, a confissão e a comunhão',
      'Os gestos: sinal da cruz, genuflexão, inclinação',
    ],
  },
  oracoes: {
    title: 'Orações',
    intro: 'As orações da Igreja, do sinal da cruz ao rosário, com o texto e a explicação de cada uma.',
    items: [
      'Orações básicas: Sinal da Cruz, Pai-Nosso, Ave-Maria, Glória, Credo',
      'Salve-Rainha, Angelus, Regina Caeli, Santo Anjo, São Miguel',
      'Ato de contrição e exame de consciência',
      'Novenas tradicionais',
      'Salmos',
    ],
  },
}

export default function App() {
  const [todayKey] = useState(() => computeTodayKey())
  const [tab, setTab] = useState<Tab>('calendario')
  const [month, setMonth] = useState<MonthRef>(() => monthOf(todayKey))
  const [selected, setSelected] = useState<LiturgicalDay | null>(null)
  const [saintId, setSaintId] = useState<string | null>(null)
  const saint = saintId ? saintById(saintId) : undefined

  const openSaint = (id: string) => {
    setSelected(null)
    setSaintId(id)
  }

  const changeTab = (next: Tab) => {
    setSaintId(null)
    setTab(next)
  }

  const renderTab = () => {
    if (saint) return <SaintPage saint={saint} onBack={() => setSaintId(null)} />
    if (tab === 'santos') return <SaintsList onOpen={openSaint} />
    if (tab !== 'calendario') return <ComingSoon {...PLANNED[tab]} />
    return (
      <Calendar
        month={month}
        todayKey={todayKey}
        onChangeMonth={setMonth}
        onToday={() => setMonth(monthOf(todayKey))}
        onSelectDay={setSelected}
      />
    )
  }

  return (
    <>
      <main className="app">
        <p className="app-mark">Missário</p>
        {renderTab()}
      </main>
      <TabBar active={tab} onChange={changeTab} />
      <DayCardDialog day={selected} onClose={() => setSelected(null)} onOpenSaint={openSaint} />
    </>
  )
}
