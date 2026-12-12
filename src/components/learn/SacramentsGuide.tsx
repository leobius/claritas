import { useState } from 'react'
import { GROUP_LABEL, SACRAMENTS, SACRAMENTS_INTRO, SACRAMENTS_INTRO_SOURCE, type SacramentId } from '../../content/learn/sacraments'
import { SacramentIcon } from './SacramentIcon'

export function SacramentsGuide() {
  const [selected, setSelected] = useState<SacramentId>('batismo')
  const sacrament = SACRAMENTS.find((s) => s.id === selected) ?? SACRAMENTS[0]
  const groups = (['iniciacao', 'cura', 'servico'] as const).map((g) => [g, SACRAMENTS.filter((s) => s.grupo === g)] as const)
  return (
    <article className="panel sacraments-guide">
      <p className="eyebrow">Os sete sacramentos</p>
      <h2 className="panel-heading">Sinais da graça de Deus</h2>
      <p className="reading">{SACRAMENTS_INTRO}</p>
      {groups.map(([group, list]) => (
        <div key={group} className="sacrament-group">
          <p className="sacrament-group-label">{GROUP_LABEL[group]}</p>
          <div className="sacrament-row" role="tablist" aria-label={GROUP_LABEL[group]}>
            {list.map((s) => (
              <button key={s.id} type="button" role="tab" aria-selected={s.id === selected} className="sacrament-tile" onClick={() => setSelected(s.id)}>
                <SacramentIcon id={s.id} />
                <span>{s.nome}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
      <section className="season-detail sacrament-detail" aria-live="polite">
        <div className="sacrament-detail-head">
          <SacramentIcon id={sacrament.id} />
          <h3>{sacrament.nome}</h3>
        </div>
        <p className="reading">{sacrament.oQueE}</p>
        <h4>O sinal</h4>
        <p>{sacrament.sinal}</p>
        <h4>Quem celebra</h4>
        <p>{sacrament.quem}</p>
        <div className="season-live">
          <p className="eyebrow">Para você</p>
          <p>{sacrament.paraVoce}</p>
        </div>
        <p className="costume-source">
          <span className="source-label">Fonte:</span> {sacrament.fonte}
        </p>
      </section>
      <p className="costume-source">
        <span className="source-label">Fonte:</span> {SACRAMENTS_INTRO_SOURCE}
      </p>
    </article>
  )
}
