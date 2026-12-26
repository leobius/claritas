export function focusTitle(from: HTMLElement): void {
  from.closest('.page, .opening-step')?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true })
}
