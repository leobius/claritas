import { useEffect, useRef, type ReactNode } from 'react'
import { useBackHandler } from '../../app/backHandlers'
import { useApp } from '../../app/context'
import { useClockValue } from '../../app/useClockValue'
import { faceOf } from '../../content/artLight'
import { devotionById } from '../../content/devotions'
import { greeting } from '../../home/greeting'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { longDate, weekLine } from '../../liturgy/labels'
import { activeSpecial } from '../../specials'
import { visibleNovenas } from '../../storage/novenas'
import { Icon, type IconName } from '../ui/Icon'

const readHour = () => new Date().getHours()

interface ItemProps {
  readonly icon: IconName
  readonly label: string
  readonly detail?: string
  readonly onClick: () => void
}

function Item({ icon, label, detail, onClick }: ItemProps) {
  return (
    <li>
      <button type="button" className="menu-item" data-tour={label} onClick={onClick}>
        <Icon name={icon} />
        <span>{label}</span>
        {detail && <small>{detail}</small>}
      </button>
    </li>
  )
}

function Group({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <section className="menu-group" aria-label={title}>
      <h2>{title}</h2>
      <ul>{children}</ul>
    </section>
  )
}

function Header({ onPatron }: { readonly onPatron: () => void }) {
  const { prefs, todayKey } = useApp()
  const hour = useClockValue(readHour)
  const day = liturgicalDay(fromIsoKey(todayKey))
  const devotion = devotionById(prefs.devotionId)
  return (
    <header className="menu-header">
      <p className="menu-praise">Louvado seja Nosso Senhor Jesus Cristo</p>
      <p className="menu-greeting">{greeting(hour, prefs.name)}</p>
      <p className="menu-date">
        {longDate(day.date)} · {weekLine(day.season, day.week)}
      </p>
      <button type="button" className="menu-patron" onClick={onPatron}>
        <span className="menu-patron-art">
          {devotion?.arte ? <img src={faceOf(devotion.arte)} alt="" /> : <Icon name="santos" />}
        </span>
        <span>
          <small>Santo de devoção</small>
          <strong>{devotion ? devotion.nome : 'Escolher um intercessor'}</strong>
        </span>
      </button>
    </header>
  )
}

interface Props {
  readonly open: boolean
  readonly onClose: () => void
}

export function SideMenu({ open, onClose }: Props) {
  const app = useApp()
  const ref = useRef<HTMLDialogElement>(null)
  useBackHandler(open, onClose)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const go = (action: () => void) => () => {
    ref.current?.close()
    onClose()
    action()
  }
  const novenas = visibleNovenas(app.novenas, app.todayKey).length
  const special = activeSpecial(app.todayKey)?.special
  const saintId = devotionById(app.prefs.devotionId)?.saintId

  return (
    <dialog
      ref={ref}
      className="side-menu"
      aria-label="Menu"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="side-menu-panel">
        <Header onPatron={go(() => app.open(saintId ? { kind: 'santo', id: saintId } : { kind: 'devocao' }))} />
        <button type="button" className="menu-search" onClick={go(() => app.open({ kind: 'buscar' }))}>
          <Icon name="busca" />
          Buscar
        </button>
        <nav aria-label="Mais lugares da Claritas">
          <Group title="Seu espaço">
            <Item icon="hoje" label="Meu dia com Deus" onClick={go(() => app.open({ kind: 'rotina' }))} />
            <Item icon="igreja" label="Minha paróquia" onClick={go(() => app.open({ kind: 'paroquia' }))} />
            <Item icon="terco" label="Rezar junto" detail={app.livingRosary ? 'Rosário Vivo' : undefined} onClick={go(() => app.open({ kind: 'junto' }))} />
            <Item icon="coracao" label="Rezar por alguém" onClick={go(() => app.open({ kind: 'pessoas' }))} />
            <Item icon="oracoes" label="Novenas" detail={novenas > 0 ? `${novenas} em andamento` : undefined} onClick={go(() => app.selectTab('oracoes', { parte: 'novenas' }))} />
            <Item icon="caderno" label="Caderno da Missa" onClick={go(() => app.selectTab('missario', { parte: 'caderno' }))} />
            <Item icon="salvos" label="Salvos" detail={app.saved.length > 0 ? String(app.saved.length) : undefined} onClick={go(() => app.open({ kind: 'salvos' }))} />
          </Group>
          <Group title="Descobrir">
            {special && <Item icon="estrela" label={special.titulo} onClick={go(() => app.open({ kind: 'especial', id: special.id }))} />}
            <Item icon="calendario" label="Calendário" onClick={go(() => app.open({ kind: 'calendario' }))} />
            <Item icon="casa" label="Costumes e tradições" onClick={go(() => app.open({ kind: 'costumes' }))} />
            <Item icon="ajuda" label="Perguntas" onClick={go(() => app.open({ kind: 'perguntas' }))} />
            <Item icon="nota" label="Canto gregoriano" onClick={go(() => app.open({ kind: 'tema', id: 'canto' }))} />
            <Item icon="missario" label="Missa Tridentina" onClick={go(() => app.selectTab('missario', { parte: 'tridentina' }))} />
          </Group>
          <Group title="Claritas">
            <Item icon="porta" label="Nunca fui, ou faz tempo" onClick={go(() => app.open({ kind: 'caminho', id: 'primeira-vez' }))} />
            <Item icon="compartilhar" label="Chamar alguém para a Missa" onClick={go(() => app.open({ kind: 'convites' }))} />
            <Item icon="telefone" label="Preciso de ajuda" onClick={go(() => app.open({ kind: 'ajuda' }))} />
            <Item icon="engrenagem" label="Ajustes" onClick={go(() => app.open({ kind: 'ajustes' }))} />
          </Group>
        </nav>
      </div>
    </dialog>
  )
}
