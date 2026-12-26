import { useApp } from '../../app/context'
import { splitSource, type SourcePart } from '../../content/sourceLinks'

function Part({ part }: { readonly part: SourcePart }) {
  const { open } = useApp()
  if (part.kind === 'text') return part.text
  if (part.kind === 'catecismo') {
    return (
      <button type="button" className="source-link source-number" aria-label={`Abrir o Catecismo no n. ${part.number}`} onClick={() => open({ kind: 'paragrafo', id: String(part.number) })}>
        {part.number}
      </button>
    )
  }
  return (
    <a className="source-link" href={part.url} target="_blank" rel="noopener noreferrer">
      {part.label}
    </a>
  )
}

export function SourceText({ source }: { readonly source: string }) {
  return splitSource(source).map((part, index) => <Part key={index} part={part} />)
}
