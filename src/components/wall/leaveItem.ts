import { flushSync } from 'react-dom'

function focusOn(place: Element | null | undefined): void {
  const target = place?.querySelector<HTMLElement>('[tabindex="-1"]') ?? place?.querySelector<HTMLElement>('button')
  target?.focus()
}

export function leaveItem(inside: Element | null, remove: () => void): void {
  const item = inside?.closest('li, article')
  const place = item?.closest('section, dialog, .page')
  const siblings = item ? [...(item.parentElement?.children ?? [])].filter(({ tagName }) => tagName === item.tagName) : []
  const at = siblings.findIndex((sibling) => sibling === item)
  const nearest = [...siblings.slice(at + 1), ...siblings.slice(0, Math.max(0, at)).reverse()]
  flushSync(remove)
  focusOn(nearest.find(({ isConnected }) => isConnected) ?? (place?.isConnected ? place : null))
}
