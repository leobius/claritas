import { isRecord } from '../storage/store'

function withSortedKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(withSortedKeys)
  if (!isRecord(value)) return value
  return Object.fromEntries(Object.keys(value).toSorted().map((key) => [key, withSortedKeys(value[key])]))
}

function comparable(value: unknown): unknown {
  const tidy = withSortedKeys(value)
  return Array.isArray(tidy) ? tidy.map((item) => JSON.stringify(item)).toSorted() : tidy
}

function parse(text: string): Readonly<Record<string, unknown>> {
  try {
    const raw: unknown = JSON.parse(text)
    return isRecord(raw) ? raw : {}
  } catch {
    return {}
  }
}

export function stampOf(copy: string): string {
  const { criadaEm } = parse(copy)
  return typeof criadaEm === 'string' ? criadaEm : ''
}

export function saysTheSame(a: string, b: string): boolean {
  const content = (copy: string) => {
    const parts = Object.entries({ ...parse(copy), criadaEm: '' }).toSorted(([one], [other]) => one.localeCompare(other))
    return JSON.stringify(parts.map(([key, value]) => [key, comparable(value)]))
  }
  return content(a) === content(b)
}
