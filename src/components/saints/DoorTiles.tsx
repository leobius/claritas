import { useApp } from '../../app/context'
import { saintById } from '../../saints'
import { doorOf, matchesFor, type DoorId } from '../../saints/encontros'
import { SaintFace } from './SaintFace'

const FACES = 3

function Faces({ id }: { readonly id: DoorId }) {
  const saints = matchesFor(id).slice(0, FACES).flatMap(({ cover }) => saintById(cover.id) ?? [])
  return (
    <span className="door-faces" aria-hidden="true">
      {saints.map((saint) => (
        <SaintFace key={saint.id} saint={saint} className="door-face" />
      ))}
    </span>
  )
}

export function DoorTiles({ ids }: { readonly ids: readonly DoorId[] }) {
  const { open } = useApp()
  return (
    <ul className="door-grid">
      {ids.map((id) => {
        const door = doorOf(id)
        if (!door) return null
        return (
          <li key={id}>
            <button type="button" className="door-tile" onClick={() => open({ kind: 'porta', id })}>
              <strong>{door.frase}</strong>
              <Faces id={id} />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
