import { useApp } from '../../app/context'
import { useFocusOnOpen } from '../../app/useFocusOnOpen'
import { fromIsoKey } from '../../liturgy/dates'
import { shortDate } from '../../liturgy/labels'
import { novenaOfSaint } from '../../novenas'
import { novenaKind } from '../../novenas/length'
import { metLine } from '../../saints/encontros/address'
import type { EncounterCover } from '../../saints/encontros/types'
import type { Saint } from '../../saints/types'
import { shareSaint } from '../../share/shareCard'
import { Icon } from '../ui/Icon'
import { SaveButton } from '../ui/SaveButton'
import { SaintArt } from './SaintArt'

const HEADROOM = 10
const HOOK_SIZES = [
  { max: 58, name: 'is-grande' },
  { max: 84, name: 'is-media' },
] as const

function hookSize(hook: string): string {
  return HOOK_SIZES.find(({ max }) => hook.length <= max)?.name ?? 'is-pequena'
}

function Marks({ marks }: { readonly marks: readonly string[] }) {
  return (
    <ul className="saint-marks">
      {marks.map((mark) => (
        <li key={mark}>{mark}</li>
      ))}
    </ul>
  )
}

interface Props {
  readonly saint: Saint
  readonly cover: EncounterCover
}

export function SaintCover({ saint, cover }: Props) {
  const { back, open, met } = useApp()
  const heading = useFocusOnOpen<HTMLHeadingElement>()
  const novena = novenaOfSaint(saint.id)
  const meeting = met.find((item) => item.id === saint.id)
  return (
    <header className="saint-cover">
      <div className="saint-cover-art">
        <SaintArt saint={saint} describe headroom={HEADROOM} />
      </div>
      <div className="saint-cover-bar">
        <button type="button" className="glass-button" onClick={back} aria-label="Voltar">
          <Icon name="voltar" />
        </button>
        <span className="saint-cover-tools">
          <button type="button" className="glass-button" aria-label={`Mandar ${saint.nome} para alguém`} onClick={() => void shareSaint(saint, cover)}>
            <Icon name="compartilhar" />
          </button>
          <SaveButton type="santo" id={saint.id} compact />
        </span>
      </div>
      <div className="saint-cover-text">
        <p className="saint-place">{cover.onde}</p>
        <p className={`saint-hook ${hookSize(cover.gancho)}`}>{cover.gancho}</p>
        <h1 ref={heading} tabIndex={-1} className="saint-name">{saint.nome}</h1>
        <p className="saint-turn">{cover.virada}</p>
        <Marks marks={cover.marcas} />
        <button type="button" className="button primary big" onClick={() => open({ kind: 'encontro', id: saint.id })}>
          Conhecer a história
        </button>
        {novena && (
          <button type="button" className="button secondary big" onClick={() => open({ kind: 'oracao', id: novena.id })}>
            Rezar a {novenaKind(novena.id)}
          </button>
        )}
        {meeting && <p className="saint-met">{metLine(cover.trato, shortDate(fromIsoKey(meeting.on)))}</p>}
      </div>
    </header>
  )
}
