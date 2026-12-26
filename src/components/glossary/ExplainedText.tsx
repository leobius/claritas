import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { piecesOf } from '../../glossary/inText'
import type { GlossaryWord } from '../../glossary/types'
import { Sheet } from '../ui/Sheet'

function WordSheet({ word, onClose }: { readonly word: GlossaryWord; readonly onClose: () => void }) {
  const { open } = useApp()
  return (
    <Sheet title={word.termo} onClose={onClose}>
      <p className="reading">{word.curta}</p>
      <button type="button" className="button secondary" onClick={() => open({ kind: 'palavra', id: word.id })}>
        Ver no glossário
      </button>
    </Sheet>
  )
}

export function ExplainedText({ text }: { readonly text: string }) {
  const pieces = useMemo(() => piecesOf(text), [text])
  const [asked, setAsked] = useState<GlossaryWord | null>(null)
  return (
    <>
      {pieces.map(({ text: words, word }, index) =>
        word ? (
          <button key={index} type="button" className="explained" aria-haspopup="dialog" onClick={() => setAsked(word)}>
            {words}
          </button>
        ) : (
          words
        ),
      )}
      {asked && <WordSheet word={asked} onClose={() => setAsked(null)} />}
    </>
  )
}
