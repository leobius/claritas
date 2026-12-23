import { useState } from 'react'
import { saintById } from '../../saints'
import { doorOf, matchesFor, type DoorId } from '../../saints/encontros'
import { gospelFor } from '../../gospel'
import { GospelRow } from '../gospel/GospelRow'
import { HelpButtons } from '../help/HelpButtons'
import { PageHeader } from '../ui/PageHeader'
import { SaintRow } from './SaintRow'

const FIRST_VIEW = 5

export function DoorScreen({ id }: { readonly id: DoorId }) {
  const [showAll, setShowAll] = useState(false)
  const door = doorOf(id)
  if (!door) throw new Error(`Porta sem texto: ${id}`)
  const matches = matchesFor(id)
  const withJesus = gospelFor(id)
  const visible = showAll ? matches : matches.slice(0, FIRST_VIEW)
  return (
    <div className="page door-page">
      <PageHeader showBack title={door.frase} intro={door.abertura} />
      <HelpButtons ids={door.ajuda} />
      <ul className="saint-rows">
        {visible.map(({ cover, fato }) => {
          const saint = saintById(cover.id)
          return saint && <SaintRow key={cover.id} saint={saint} detail={fato} />
        })}
      </ul>
      {visible.length < matches.length && (
        <button type="button" className="button secondary" onClick={() => setShowAll(true)}>
          Ver mais santos
        </button>
      )}
      {withJesus && (
        <section className="saints-block">
          <h2>Com Jesus</h2>
          <ul className="saint-rows">
            <GospelRow encounter={withJesus} />
          </ul>
        </section>
      )}
      <section className="door-end">
        <p>{door.fim}</p>
        <blockquote>{door.comecar}</blockquote>
      </section>
    </div>
  )
}
