import { useApp } from '../../app/context'
import { faceOf } from '../../content/artLight'
import { paintingByName } from '../../content/paintingByName'
import type { GospelEncounter } from '../../gospel/types'

export function GospelRow({ encounter }: { readonly encounter: GospelEncounter }) {
  const { open } = useApp()
  const art = paintingByName(encounter.imagem)
  return (
    <li>
      <button type="button" className="saint-row" onClick={() => open({ kind: 'jesus', id: encounter.id })}>
        <span className="saint-face">{art && <img src={faceOf(art)} alt="" loading="lazy" />}</span>
        <span className="saint-row-text">
          <strong>{encounter.gancho}</strong>
          <small>
            {encounter.quem} · {encounter.onde}
          </small>
        </span>
      </button>
    </li>
  )
}
