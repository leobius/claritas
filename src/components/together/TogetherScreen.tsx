import { useRef, useState, type FormEvent } from 'react'
import { useApp } from '../../app/context'
import { useCloud } from '../../cloud/client'
import type { Page } from '../../navigation/routes'
import { isPrayedOn } from '../../storage/livingRosary'
import { removeAppointment, upcomingAppointments, type Appointment } from '../../storage/appointments'
import { gatheringFrom, linkInside } from '../../together/link'
import { dayWithHour } from '../../together/messages'
import { Icon, type IconName } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'

interface Way {
  readonly page: Page
  readonly icon: IconName
  readonly title: string
  readonly detail: string
}

const WAYS: readonly Way[] = [
  { page: { kind: 'terco-juntos' }, icon: 'terco', title: 'O terço na mesma hora', detail: 'Com um amigo ou com a família' },
  { page: { kind: 'pedir-oracao' }, icon: 'coracao', title: 'Pedir oração', detail: 'Uma mensagem com a sua intenção' },
  { page: { kind: 'convites' }, icon: 'igreja', title: 'Ir à Santa Missa com alguém', detail: 'O convite pronto para mandar' },
]

function useLivingRosaryDetail(): string {
  const { livingRosary, todayKey } = useApp()
  if (!livingRosary) return 'Vinte pessoas, um mistério cada uma'
  return isPrayedOn(livingRosary, todayKey) ? 'A sua parte de hoje está rezada' : 'A sua dezena de hoje'
}

function WayRow({ page, icon, title, detail }: Way) {
  const { open } = useApp()
  return (
    <li>
      <button type="button" className="question-row way-row" onClick={() => open(page)}>
        <Icon name={icon} />
        <span>
          {title}
          <small>{detail}</small>
        </span>
        <Icon name="avancar" />
      </button>
    </li>
  )
}

const APPOINTMENT_LABEL: Readonly<Record<Appointment['tipo'], string>> = { terco: 'Terço', missa: 'Missa' }

function Appointments() {
  const { appointments, updateAppointments, todayKey } = useApp()
  const [removed, setRemoved] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const upcoming = upcomingAppointments(appointments, todayKey)
  if (upcoming.length === 0 && removed === '') return null
  const remove = (id: number, title: string) => {
    updateAppointments((items) => removeAppointment(items, id))
    setRemoved(`${title}: desmarcado. Avise quem ia com você.`)
    heading.current?.focus({ preventScroll: true })
  }
  return (
    <section className="saints-block">
      <h2 ref={heading} tabIndex={-1}>Combinado</h2>
      <p className="summary-note" role="status">
        {removed}
      </p>
      {upcoming.length > 0 && <ul className="rosary-places panel">
        {upcoming.map((item) => {
          const title = `${APPOINTMENT_LABEL[item.tipo]} ${dayWithHour(item.dia, item.hora, todayKey)}`
          return (
            <li key={item.id} className="rosary-place">
              <span>
                <strong>{title}</strong>
                <small>{[item.com && `Com ${item.com}`, item.lugar].filter(Boolean).join(' · ')}</small>
              </span>
              <button type="button" className="icon-button small" aria-label={`Desmarcar: ${title}`} onClick={() => remove(item.id, title)}>
                <Icon name="fechar" />
              </button>
            </li>
          )
        })}
      </ul>}
    </section>
  )
}

function PasteInvite() {
  const { open } = useApp()
  const [text, setText] = useState('')
  const [isWrong, setIsWrong] = useState(false)
  const field = useRef<HTMLInputElement>(null)
  const submit = (event: FormEvent) => {
    event.preventDefault()
    const link = linkInside(text)
    const isInvite = gatheringFrom(link) !== undefined
    setIsWrong(!isInvite)
    if (!isInvite) return field.current?.focus()
    setText('')
    open({ kind: 'convite', id: link })
  }
  return (
    <details className="accordion-item">
      <summary>
        <span>Recebi um convite</span>
      </summary>
      <form className="intention-form together-paste" onSubmit={submit}>
        <label className="name-field">
          <span>Cole aqui a mensagem que você recebeu</span>
          <input ref={field} type="text" value={text} autoComplete="off" aria-invalid={isWrong} onChange={(event) => setText(event.target.value)} />
        </label>
        <button type="submit" className="button secondary">
          Abrir o convite
        </button>
        <p className="summary-note" role="status">
          {isWrong && 'Não achei um convite da Claritas nessa mensagem. Copie a mensagem inteira, com o link.'}
        </p>
      </form>
    </details>
  )
}

export function TogetherScreen() {
  const { session } = useCloud()
  const detail = useLivingRosaryDetail()
  return (
    <div className="page">
      <PageHeader showBack title="Rezar junto" intro="Jesus prometeu estar no meio de dois ou três reunidos em nome dele (Mt 18,20)." />
      <ul className="question-list">
        {session.status !== 'desligada' && <WayRow page={{ kind: 'mural' }} icon="maos" title="Mural de orações" detail="Peça oração e reze por quem pediu" />}
        <WayRow page={{ kind: 'rosario-vivo' }} icon="estrela" title="Rosário Vivo" detail={detail} />
        {WAYS.map((way) => (
          <WayRow key={way.title} {...way} />
        ))}
      </ul>
      <Appointments />
      <PasteInvite />
      <p className="path-note">Os convites vão direto do seu celular para a conversa, e a Claritas não fica com eles.</p>
    </div>
  )
}
