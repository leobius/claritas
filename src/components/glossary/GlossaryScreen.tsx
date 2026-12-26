import { useDeferredValue, useMemo, useRef, useState } from 'react'
import { useApp } from '../../app/context'
import { byLetter, findWords, GROUP_LINES, GROUP_NAMES, GROUPS, wordsOf } from '../../glossary'
import type { GlossaryGroup } from '../../glossary/types'
import { ReadingRow } from '../reading/ReadingRow'
import { PageHeader } from '../ui/PageHeader'
import { SearchField } from '../ui/SearchField'
import { WordList } from './WordList'

function Letters({ letters }: { readonly letters: readonly string[] }) {
  const nav = useRef<HTMLElement>(null)
  const goTo = (letter: string) => nav.current?.closest('.page')?.querySelector(`#letra-${letter}`)?.scrollIntoView({ block: 'start' })
  return (
    <nav ref={nav} className="letter-grid" aria-label="Ir para a letra">
      {letters.map((letter) => (
        <button key={letter} type="button" onClick={() => goTo(letter)}>
          {letter}
        </button>
      ))}
    </nav>
  )
}

function Alphabet() {
  const groups = useMemo(() => byLetter(wordsOf('todas')), [])
  return (
    <>
      <Letters letters={groups.map(({ letra }) => letra)} />
      {groups.map(({ letra, palavras }) => (
        <section key={letra} className="saints-block" aria-labelledby={`letra-${letra}`}>
          <h2 id={`letra-${letra}`}>{letra}</h2>
          <WordList words={palavras} />
        </section>
      ))}
    </>
  )
}

function Subjects() {
  const { open } = useApp()
  return (
    <ul className="reading-rows">
      {GROUPS.map((group) => (
        <ReadingRow key={group} title={GROUP_NAMES[group]} line={GROUP_LINES[group]} onClick={() => open({ kind: 'glossario-assunto', id: group })} />
      ))}
      <ReadingRow title="De A a Z" line={`As ${wordsOf('todas').length} palavras, em ordem`} onClick={() => open({ kind: 'glossario-assunto', id: 'todas' })} />
    </ul>
  )
}

function Found({ query }: { readonly query: string }) {
  const { open } = useApp()
  const words = useMemo(() => findWords(query), [query])
  return (
    <>
      <p className="only-heard" role="status">
        {words.length === 1 ? '1 palavra' : `${words.length} palavras`}
      </p>
      {words.length > 0 && <WordList words={words} />}
      {words.length === 0 && (
        <div className="empty-search">
          <p className="card-text">Essa palavra ainda não está no glossário.</p>
          <button type="button" className="button secondary" onClick={() => open({ kind: 'buscar', texto: query })}>
            Procurar em todo o app
          </button>
        </div>
      )}
    </>
  )
}

export function GlossarySubjectScreen({ id }: { readonly id: string }) {
  const group = GROUPS.find((name): name is GlossaryGroup => name === id)
  return (
    <div className="page glossary-page">
      <PageHeader showBack eyebrow="Glossário" title={group ? GROUP_NAMES[group] : 'De A a Z'} />
      {group ? <WordList words={wordsOf(group)} /> : <Alphabet />}
    </div>
  )
}

export function GlossaryScreen() {
  const [query, setQuery] = useState('')
  const wanted = useDeferredValue(query).trim()
  return (
    <div className="page glossary-page">
      <PageHeader showBack title="Glossário" intro="As palavras da Igreja: o que são, para que servem e de onde vêm." />
      <SearchField value={query} onChange={setQuery} placeholder="Procurar uma palavra" />
      {wanted.length > 1 ? <Found query={wanted} /> : <Subjects />}
    </div>
  )
}
