import { useCallback, useEffect, useRef, useState } from 'react'
import { useAmbienceApi } from '../../ambience/context'
import { useApp } from '../../app/context'
import { useKeepAwake } from '../../app/presence'
import { useChantPlayer } from '../../chants/context'
import { wholeResponse } from '../../prayers/response'
import type { Passage } from '../../prayers/spoken'
import { useReader } from '../../rosary/useReader'
import { VOICE_CLIPS } from '../../rosary/voiceClips'
import { SYNTHETIC_NOTE } from '../../voice/note'
import { takeTurn } from '../../voice/oneAtATime'
import { Icon } from '../ui/Icon'

export interface Verse {
  readonly pt: string
  readonly la?: string
}

interface Props {
  readonly passage?: Passage
  readonly latin?: Passage
  readonly start?: number
  readonly verses: readonly Verse[]
  readonly isLatinFirst?: boolean
}

type Tongue = 'pt' | 'la'

interface Spoken {
  readonly tongue: Tongue
  readonly verso: number
}

const LISTEN: Readonly<Record<Tongue, string>> = { pt: 'Ouvir', la: 'Em latim' }
const LISTEN_ALOUD: Readonly<Record<Tongue, string>> = { pt: 'Ouvir', la: 'Ouvir em latim' }

interface VerseProps {
  readonly verse: Verse
  readonly spokenIn?: Tongue
  readonly isLatinFirst: boolean
}

function VerseText({ verse: { pt, la }, spokenIn, isLatinFirst }: VerseProps) {
  const place = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (spokenIn) place.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [spokenIn])
  const isMeaning = isLatinFirst && la !== undefined
  const portuguese = pt && (
    <p lang="pt-BR" className={isMeaning ? 'meaning' : undefined}>
      {wholeResponse(pt)}
    </p>
  )
  return (
    <div ref={place} className={spokenIn ? `verse is-spoken is-spoken-${spokenIn}` : 'verse'}>
      {!isMeaning && portuguese}
      {la && (
        <p lang="la" className="latin">
          {wholeResponse(la)}
        </p>
      )}
      {isMeaning && portuguese}
    </div>
  )
}

function WhileSpeaking() {
  const { setUnderVoice } = useAmbienceApi()
  useKeepAwake()
  useEffect(() => {
    setUnderVoice(true)
    return () => setUnderVoice(false)
  }, [setUnderVoice])
  return null
}

interface ListenProps {
  readonly passage: Passage
  readonly tongue: Tongue
  readonly isAlone: boolean
  readonly onSpeak: (tongue: Tongue, verso: number | null) => void
}

function ListenButton({ passage: { nome, linhas }, tongue, isAlone, onSpeak }: ListenProps) {
  const { prefs } = useApp()
  const { pause: hushChant } = useChantPlayer()
  const { current, playing, ended, toggle, pause, goToLine } = useReader({ lines: linhas, startStep: linhas[0].passo, pace: prefs.rosaryPace, voice: 'junto', waits: true })
  const { verso } = linhas[current]
  useEffect(() => pause, [pause])
  useEffect(() => {
    if (!playing) return
    onSpeak(tongue, verso)
    return () => onSpeak(tongue, null)
  }, [playing, tongue, verso, onSpeak])
  const press = () => {
    if (!playing) {
      takeTurn(pause)
      hushChant()
    }
    if (ended) goToLine(0)
    else toggle()
  }
  const label = [playing ? 'Pausar' : LISTEN_ALOUD[tongue], nome].filter(Boolean).join(': ')
  return (
    <button type="button" className="button secondary small" aria-label={label} onClick={press}>
      <Icon name={playing ? 'pausa' : 'tocar'} />
      {playing ? 'Pausar' : LISTEN[isAlone ? 'pt' : tongue]}
    </button>
  )
}

interface Voice {
  readonly tongue: Tongue
  readonly passage: Passage
}

interface VoicedProps {
  readonly voices: readonly Voice[]
  readonly start: number
  readonly verses: readonly Verse[]
  readonly isLatinFirst: boolean
}

function VoicedPassage({ voices, start, verses, isLatinFirst }: VoicedProps) {
  const [spoken, setSpoken] = useState<Spoken | null>(null)
  const [hasBegun, setHasBegun] = useState(false)
  const speak = useCallback((tongue: Tongue, verso: number | null) => {
    if (verso !== null) setHasBegun(true)
    setSpoken((before) => (verso !== null ? { tongue, verso } : before?.tongue === tongue ? null : before))
  }, [])
  return (
    <>
      <div className="passage-voice">
        <div className="passage-listen">
          {voices.map(({ tongue, passage }) => (
            <ListenButton key={tongue} passage={passage} tongue={tongue} isAlone={voices.length === 1} onSpeak={speak} />
          ))}
        </div>
        {hasBegun && <small>{SYNTHETIC_NOTE}</small>}
      </div>
      {spoken && <WhileSpeaking />}
      {verses.map((verse, index) => (
        <VerseText key={`${index}-${verse.pt.slice(0, 10)}`} verse={verse} isLatinFirst={isLatinFirst} spokenIn={spoken?.verso === start + index ? spoken.tongue : undefined} />
      ))}
    </>
  )
}

const hasVoice = (passage: Passage | undefined): passage is Passage =>
  passage !== undefined && passage.linhas.length > 0 && passage.linhas.every(({ clipe }) => clipe !== undefined && clipe in VOICE_CLIPS)

export function SpokenPassage({ passage, latin, start = passage?.verso ?? 0, verses, isLatinFirst = false }: Props) {
  const voices: readonly Voice[] = [...(hasVoice(passage) ? [{ tongue: 'pt' as const, passage }] : []), ...(hasVoice(latin) ? [{ tongue: 'la' as const, passage: latin }] : [])]
  if (voices.length > 0) return <VoicedPassage voices={voices} start={start} verses={verses} isLatinFirst={isLatinFirst} />
  return verses.map((verse, index) => <VerseText key={`${index}-${verse.pt.slice(0, 10)}`} verse={verse} isLatinFirst={isLatinFirst} />)
}
