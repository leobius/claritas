import { useApp } from '../../app/context'
import type { RosaryPlace } from '../../livingRosary/places'

interface Props {
  readonly place: RosaryPlace
  readonly minutes: number
}

export function DecadeButton({ place, minutes }: Props) {
  const { open } = useApp()
  return (
    <button type="button" className="button secondary big is-double" onClick={() => open({ kind: 'rezar-misterio', lugar: place.lugar })}>
      Rezar um mistério
      <small>
        uma dezena, cerca de {minutes} minutos
      </small>
    </button>
  )
}
