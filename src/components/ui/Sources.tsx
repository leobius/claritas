import { SourceText } from './SourceText'

export function Sources({ sources }: { readonly sources: readonly string[] }) {
  return (
    <details className="path-sources">
      <summary>Fontes</summary>
      <ul>
        {sources.map((source) => (
          <li key={source}>
            <SourceText source={source} />
          </li>
        ))}
      </ul>
    </details>
  )
}
