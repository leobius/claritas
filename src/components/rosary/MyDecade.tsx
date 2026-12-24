import { useState } from 'react'
import { useApp } from '../../app/context'
import { focusOf } from '../../content/artLight'
import { mysteryArt } from '../../content/learn/mysteryArt'
import { placeAt } from '../../livingRosary/places'
import { BLOCKED, useReminderSwitch } from '../../notifications/useReminderSwitch'
import { isPrayedOn, setDecadeHour, type LivingRosary } from '../../storage/livingRosary'
import { ConfirmDialog } from '../ui/ConfirmDialog'
import { SwitchRow } from '../ui/SwitchRow'
import { EyesClosedButton } from './EyesClosedButton'
import { GroupPlaces } from './GroupPlaces'

const FIRST_HOUR = '20:00'

function PrayMine({ group }: { readonly group: LivingRosary }) {
  const { open, todayKey } = useApp()
  const place = placeAt(group.lugar)
  if (!place) return null
  const art = mysteryArt(place.terco.id, place.posicao)
  const isDone = isPrayedOn(group, todayKey)
  return (
    <section className="rosary-now">
      {art && <img src={art.arquivo} alt={art.titulo} style={{ objectPosition: focusOf(art) }} />}
      <p className="immersive-label">O meu: {place.nome}</p>
      <h2>{place.misterio.titulo}</h2>
      {isDone && <p className="path-note" role="status">A sua parte de hoje está rezada.</p>}
      <button type="button" className={isDone ? 'button secondary big' : 'button primary big'} onClick={() => open({ kind: 'rezar-dezena' })}>
        {isDone ? 'Rezar outra vez' : 'Rezar a minha dezena'}
      </button>
      <EyesClosedButton page={{ kind: 'rezar-dezena', olhosFechados: true }} />
    </section>
  )
}

function DecadeReminder({ group }: { readonly group: LivingRosary }) {
  const { updateLivingRosary } = useApp()
  const isOn = group.hora !== ''
  const { blocked, change } = useReminderSwitch(isOn)
  const setHour = (hora: string) => updateLivingRosary((current) => current && setDecadeHour(current, hora))
  return (
    <section className="routine-block">
      <SwitchRow checked={isOn} title="Lembrar da minha dezena" detail="Na volta para casa, depois do jantar, antes de dormir." onToggle={() => void change(!isOn, (next) => setHour(next ? FIRST_HOUR : ''))} />
      {isOn && (
        <label className="name-field moment-hour">
          <span>Horário</span>
          <input type="time" required aria-label="Horário da minha dezena" value={group.hora} onChange={(event) => event.target.value && setHour(event.target.value)} />
        </label>
      )}
      <p className="summary-note" role="status">
        {blocked && BLOCKED}
      </p>
    </section>
  )
}

export function MyDecade({ group }: { readonly group: LivingRosary }) {
  const { updateLivingRosary } = useApp()
  const [leaving, setLeaving] = useState(false)
  const leave = () => {
    updateLivingRosary(() => null)
    setLeaving(false)
    window.scrollTo({ top: 0 })
  }
  return (
    <>
      <PrayMine group={group} />
      <DecadeReminder group={group} />
      {group.organiza ? <GroupPlaces group={group} /> : <p className="path-note">Quem chamou você cuida dos lugares do grupo. Se um dia precisar sair, avise, para outra pessoa assumir o seu mistério.</p>}
      <button type="button" className="button secondary" onClick={() => setLeaving(true)}>
        {group.organiza ? 'Encerrar o grupo neste celular' : 'Sair do grupo'}
      </button>
      <ConfirmDialog
        open={leaving}
        title={group.organiza ? 'Encerrar? Os nomes dos lugares serão apagados deste celular.' : 'Sair do Rosário Vivo? Avise quem chamou você.'}
        confirmLabel={group.organiza ? 'Encerrar' : 'Sair'}
        onConfirm={leave}
        onCancel={() => setLeaving(false)}
      />
    </>
  )
}
