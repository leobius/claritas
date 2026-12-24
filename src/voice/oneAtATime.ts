let hushLast: (() => void) | undefined

export function takeTurn(hush: () => void): void {
  if (hushLast !== hush) hushLast?.()
  hushLast = hush
}
