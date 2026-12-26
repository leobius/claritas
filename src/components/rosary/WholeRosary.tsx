import { useState } from 'react'
import { useApp } from '../../app/context'
import { mysteryArt } from '../../content/learn/mysteryArt'
import { rosaryWalk } from '../../content/learn/rosaryWalk'
import { WEEKDAY_NAMES } from '../../liturgy/titles'
import { placeOf } from '../../livingRosary/places'
import { ROSARY_MYSTERIES } from '../../prayers'
import type { RosaryMysterySet } from '../../prayers/types'
import { HomeRow } from '../home/HomeRow'
import { PaintedStep } from '../painted/PaintedStep'
import { Icon } from '../ui/Icon'
import { Segmented } from '../ui/Segmented'
import { useRosaryMinutes } from './useRosaryMinutes'

type SetId = RosaryMysterySet['id']

const LABEL: Readonly<Record<SetId, string>> = { gozosos: 'Gozosos', luminosos: 'Luminosos', dolorosos: 'Dolorosos', gloriosos: 'Gloriosos' }
const OPTIONS = ROSARY_MYSTERIES.map(({ id }) => ({ id, label: LABEL[id] }))

const DAYS = new Intl.ListFormat('pt-BR')

function daysOf({ dias }: RosaryMysterySet): string {
  const [first, ...rest] = DAYS.format(dias.map((day) => WEEKDAY_NAMES[day].replace('-feira', '').toLowerCase()))
  return `${first.toUpperCase()}${rest.join('')}`
}

export function WholeRosary({ todayId }: { readonly todayId: SetId }) {
  const { open } = useApp()
  const minutesOf = useRosaryMinutes()
  const [chosen, setChosen] = useState<SetId>(todayId)
  const set = ROSARY_MYSTERIES.find(({ id }) => id === chosen) ?? ROSARY_MYSTERIES[0]
  const isToday = set.id === todayId
  return (
    <section className="painted-parts">
      <h2>O Rosário inteiro</h2>
      <p>São quatro terços, seguidos ou ao longo do dia. Você também pode escolher só os mistérios que quer meditar.</p>
      <Segmented isTight label="Mistérios" options={OPTIONS} value={chosen} onChange={setChosen} />
      <p className="painted-days">
        {daysOf(set)}
        {isToday && ' · hoje'}
      </p>
      <ol className="painted-steps">
        {set.misterios.map(({ titulo, referencia, meditacao }, index) => (
          <PaintedStep key={titulo} art={mysteryArt(set.id, index)} label={`${index + 1}º mistério`} title={titulo}>
            <p>{meditacao}</p>
            <p className="reference">{referencia}</p>
            <button type="button" className="button secondary" onClick={() => open({ kind: 'rezar-misterio', lugar: placeOf(set.id, index)?.lugar ?? 1 })}>
              Rezar este mistério
            </button>
          </PaintedStep>
        ))}
      </ol>
      {!isToday && (
        <button type="button" className="button secondary big is-double" onClick={() => open({ kind: 'rezar-terco', conjunto: set.id })}>
          Rezar estes cinco mistérios
          <small>cerca de {minutesOf(set, rosaryWalk(set))} minutos</small>
        </button>
      )}
      <HomeRow media={<Icon name="estrela" />} label="Vinte pessoas, um mistério cada uma" title="Rosário Vivo" onClick={() => open({ kind: 'rosario-vivo' })} />
    </section>
  )
}
