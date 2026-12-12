import { Fragment } from 'react'
import { splitSource } from '../../content/sourceLinks'

export function SourceText({ source }: { readonly source: string }) {
  return (
    <>
      {splitSource(source).map((part, index) =>
        part.kind === 'text' ? (
          <Fragment key={index}>{part.text}</Fragment>
        ) : (
          <a key={index} className="source-link" href={part.url} target="_blank" rel="noopener noreferrer">
            {part.label}
          </a>
        ),
      )}
    </>
  )
}
