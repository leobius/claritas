const PROBE_PX = 10
const ROOT_PX = 16
const HUGE = 1.5

const sizeOf = (element: Element) => Number.parseFloat(getComputedStyle(element).fontSize)

function systemZoom(): number {
  const probe = document.createElement('span')
  probe.style.fontSize = `${PROBE_PX}px`
  document.body.append(probe)
  const zoom = sizeOf(probe) / PROBE_PX
  probe.remove()
  return Number.isFinite(zoom) && zoom > 0 ? zoom : 1
}

export function markTextSize(chosen: string): void {
  const root = document.documentElement
  root.dataset.letra = chosen
  root.style.setProperty('--zoom', String(systemZoom()))
  root.dataset.texto = sizeOf(root) / ROOT_PX >= HUGE ? 'enorme' : 'comum'
}
