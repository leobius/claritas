import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { useApp } from '../../app/context'
import { useCloud } from '../../cloud/client'
import { LIMITS, TERMS_VERSION, type Profile } from '../../cloud/contract'
import { isCallForHelp } from '../../search/crisis'
import { markNoticeSeen } from '../../storage/preferences'
import { canPublish, cleanDraft, roomLeft } from '../../wall/draft'
import { NEW_INTENTION } from '../../wall/drafts'
import { withPublished } from '../../wall/state'
import { wallStore } from '../../wall/store'
import { SUSPENDED } from '../../wall/texts'
import { NO_NAME } from '../../wall/words'
import { Icon } from '../ui/Icon'
import { SwitchRow } from '../ui/SwitchRow'
import { ConfirmEmailNote } from './ConfirmEmailNote'
import { HelpSheet } from './HelpSheet'
import { RulesSheet } from './RulesSheet'
import { useDraft } from './useDraft'

interface FormProps {
  readonly me: Profile
  readonly onClose: () => void
}

function useFocusOnce(field: RefObject<HTMLElement | null>): void {
  const hasFocused = useRef(false)
  useEffect(() => {
    if (hasFocused.current) return
    hasFocused.current = true
    field.current?.focus()
  }, [field])
}

function ComposerForm({ me, onClose }: FormProps) {
  const { wall } = useCloud()
  const { draft: { texto: text, semNome, isSending, failure }, write, send: sendDraft } = useDraft(NEW_INTENTION)
  const [isTooShort, setIsTooShort] = useState(false)
  const [isOfferingHelp, setIsOfferingHelp] = useState(false)
  const field = useRef<HTMLTextAreaElement>(null)
  useFocusOnce(field)

  const send = async () => {
    const intention = await sendDraft('publicar', () => wall.publish({ texto: cleanDraft(text), semNome }))
    if (!intention) return
    wallStore.change(me.id, (current) => withPublished(current, intention))
    wallStore.tell('O seu pedido está no mural.')
    onClose()
  }
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (isSending) return
    setIsTooShort(!canPublish(text))
    if (!canPublish(text)) return field.current?.focus()
    if (isCallForHelp(text)) return setIsOfferingHelp(true)
    void send()
  }
  return (
    <form className="wall-composer" onSubmit={submit}>
      <label className="wall-field">
        <span>Pelo que você quer que rezem?</span>
        <textarea
          ref={field}
          rows={4}
          value={text}
          readOnly={isSending}
          maxLength={LIMITS.intencao.max}
          placeholder="Rezem por mim, preciso de um emprego."
          aria-describedby="pedido-dica"
          onChange={(event) => write({ texto: event.target.value })}
        />
      </label>
      <p id="pedido-dica" className="wall-hint">
        De outra pessoa, só o primeiro nome. <span aria-live="polite">{roomLeft(text, LIMITS.intencao.max)}</span>
      </p>
      <SwitchRow checked={semNome} title="Pedir sem o meu nome" detail={`Aparece como ${semNome ? NO_NAME : me.nome}.`} onToggle={() => write({ semNome: !semNome })} />
      <p className="wall-failure" role="alert">{isTooShort ? 'Escreva o seu pedido em uma ou duas frases.' : failure}</p>
      <div className="wall-composer-foot">
        <button type="button" className="button secondary" onClick={onClose}>
          Agora não
        </button>
        <button type="submit" className="button primary" aria-disabled={isSending}>
          {isSending ? 'Publicando' : 'Colocar no mural'}
        </button>
      </div>
      {isOfferingHelp && (
        <HelpSheet
          onClose={() => setIsOfferingHelp(false)}
          onPublish={() => {
            setIsOfferingHelp(false)
            void send()
          }}
        />
      )}
    </form>
  )
}

export function Composer({ me }: { readonly me: Profile }) {
  const { session } = useCloud()
  const { prefs, updatePrefs } = useApp()
  const [step, setStep] = useState<'fechado' | 'regras' | 'escrevendo'>('fechado')
  const { draft: { texto, isSending, failure } } = useDraft(NEW_INTENTION)
  const place = useRef<HTMLDivElement>(null)
  const rulesKey = `mural-regras:${TERMS_VERSION}:${me.id}`
  const start = () => {
    wallStore.tell('')
    setStep(prefs.noticesSeen.includes(rulesKey) ? 'escrevendo' : 'regras')
  }
  const accept = () => {
    updatePrefs((current) => markNoticeSeen(current, rulesKey))
    setStep('escrevendo')
  }
  const close = () => {
    const hadFocus = place.current?.contains(document.activeElement)
    flushSync(() => setStep('fechado'))
    if (hadFocus) place.current?.querySelector('button')?.focus()
  }
  if (me.suspenso) return <p className="wall-suspended">{SUSPENDED}</p>
  if (!session.isEmailConfirmed) return <ConfirmEmailNote />
  if (step === 'escrevendo') {
    return (
      <div ref={place}>
        <ComposerForm me={me} onClose={close} />
      </div>
    )
  }
  const label = texto.trim() ? 'Continuar o seu pedido' : 'Pedir oração'
  return (
    <div ref={place} className="wall-ask">
      <button type="button" className="button primary big wide" onClick={start}>
        <Icon name="maos" />
        {isSending ? 'Publicando o seu pedido' : label}
      </button>
      <p className="wall-failure" role="alert">{failure}</p>
      {step === 'regras' && <RulesSheet onAccept={accept} onClose={() => setStep('fechado')} />}
    </div>
  )
}
