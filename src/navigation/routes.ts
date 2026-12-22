export type Tab = 'hoje' | 'calendario' | 'missario' | 'oracoes' | 'aprender'

export type Page =
  | { readonly kind: 'santo'; readonly id: string }
  | { readonly kind: 'santos' }
  | { readonly kind: 'salvos' }
  | { readonly kind: 'ajustes' }
  | { readonly kind: 'oracao'; readonly id: string }
  | { readonly kind: 'terco' }
  | { readonly kind: 'guiada'; readonly id: string }
  | { readonly kind: 'especial'; readonly id: string; readonly parte?: string }

export interface TabView {
  readonly parte?: string
  readonly data?: string
}

export interface NavState {
  readonly tab: Tab
  readonly view?: TabView
  readonly visit?: number
  readonly stack: readonly Page[]
}

export const INITIAL_NAV: NavState = { tab: 'hoje', stack: [] }

function samePage(a: Page, b: Page): boolean {
  return a.kind === b.kind && ('id' in a ? a.id : '') === ('id' in b ? b.id : '')
}

export function openPage(state: NavState, page: Page): NavState {
  const top = state.stack[state.stack.length - 1]
  if (top && samePage(top, page)) return state
  return { ...state, stack: [...state.stack, page] }
}

export function selectTab(state: NavState, tab: Tab, view?: TabView): NavState {
  if (view) return { tab, view, visit: (state.visit ?? 0) + 1, stack: [] }
  if (state.tab === tab && state.stack.length === 0) return state
  return { tab, stack: [] }
}

export function goBack(state: NavState): NavState | null {
  if (state.stack.length > 0) return { ...state, stack: state.stack.slice(0, -1) }
  if (state.tab !== 'hoje') return INITIAL_NAV
  return null
}

export function currentPage(state: NavState): Page | undefined {
  return state.stack[state.stack.length - 1]
}
