import { useState, type MouseEvent } from 'react'
import { savedAtLabel } from '../../account/savedAt'
import { COPY_CONTENT, COPY_STATUS, OTHER_PERSON } from '../../account/texts'
import { useCopy } from '../../cloud/copyContext'
import type { CopyStatus } from '../../cloud/copySync'
import { AccountLine } from './AccountLine'
import { SaveFile } from './SaveFile'
import { focusTitle } from './focusTitle'

export function OtherPerson({ onAnswer }: { readonly onAnswer?: () => void }) {
  const { join, keepApart } = useCopy()
  const answer = (act: () => unknown) => (event: MouseEvent<HTMLButtonElement>) => {
    focusTitle(event.currentTarget)
    act()
    onAnswer?.()
  }
  return (
    <section className="panel account-question">
      <h2 className="panel-heading">{OTHER_PERSON.titulo}</h2>
      <p>{OTHER_PERSON.texto}</p>
      <div className="account-answers">
        <button type="button" className="button primary wide" onClick={answer(join)}>
          Juntar com as minhas
        </button>
        <button type="button" className="button secondary wide" onClick={answer(keepApart)}>
          Não juntar
        </button>
      </div>
    </section>
  )
}

const QUIET: readonly CopyStatus[] = ['parada', 'salvando', 'em-dia', 'esperando']

export function CopyNotice() {
  const { status } = useCopy()
  const [isChanging, setIsChanging] = useState(false)
  if (status === 'outra-pessoa' || (status === 'separada' && isChanging)) return <OtherPerson onAnswer={() => setIsChanging(false)} />
  if (QUIET.includes(status)) return null
  return (
    <section className="panel account-notice">
      <h2 className="panel-title">Suas anotações</h2>
      <p role="status">{COPY_STATUS[status]}</p>
      {status === 'grande-demais' && <SaveFile />}
      {status === 'separada' && (
        <div className="panel-actions">
          <button
            type="button"
            className="button secondary small"
            onClick={(event) => {
              focusTitle(event.currentTarget)
              setIsChanging(true)
            }}
          >
            Escolher de novo
          </button>
        </div>
      )}
    </section>
  )
}

export function CopyLine() {
  const { status, savedAt } = useCopy()
  if (!QUIET.includes(status)) return null
  return (
    <AccountLine title="Suas anotações" value={COPY_STATUS[status]}>
      {savedAt && <p>Última cópia: {savedAtLabel(savedAt)}.</p>}
      <p>{COPY_CONTENT}</p>
    </AccountLine>
  )
}
