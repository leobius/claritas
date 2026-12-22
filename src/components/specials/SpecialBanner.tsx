import { useApp } from '../../app/context'
import { activeSpecial, currentNotice } from '../../specials'
import { Icon } from '../ui/Icon'

export function SpecialBanner() {
  const { todayKey, open } = useApp()
  const active = activeSpecial(todayKey)
  const current = active && currentNotice(active, todayKey)
  if (!active || !current) return null
  const { special } = active
  return (
    <button type="button" className="special-banner" onClick={() => open({ kind: 'especial', id: special.id, parte: current.notice.parte })}>
      <img src={special.arte.arquivo} alt="" />
      <span className="special-banner-text">
        <span className="special-pill">{current.chamada}</span>
        <strong>{current.notice.titulo}</strong>
        <small>{current.notice.texto}</small>
      </span>
      <Icon name="avancar" className="feature-arrow" />
    </button>
  )
}
