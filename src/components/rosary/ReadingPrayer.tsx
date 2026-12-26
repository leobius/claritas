import { useCallback, useEffect, type ReactNode } from 'react'
import { useAmbience } from '../../ambience/context'
import { PRAYER_PLAN } from '../../ambience/plans'
import { useApp } from '../../app/context'
import { useChantPlayer } from '../../chants/context'
import { useFocusOnOpen } from '../../app/useFocusOnOpen'
import { feelTouch } from '../../app/presence'
import { lightOf } from '../../content/artLight'
import { clipOf } from '../../rosary/clipOf'
import type { ReadingGuide } from '../../rosary/guide'
import { useReader } from '../../rosary/useReader'
import { setRosaryPace, setRosaryVoice } from '../../storage/preferences'
import '../../styles/rosary.css'
import { useImmersive } from '../immersive/useImmersive'
import { Icon } from '../ui/Icon'
import { SoundButton } from '../ui/SoundButton'
import { Cord } from './Cord'
import { MysteryPainting } from './MysteryPainting'
import { ReadingControls } from './ReadingControls'
import { ReadingText } from './ReadingText'
import { useResting } from './useResting'
import { useSwipe } from './useSwipe'

interface LanguageSwitch {
  readonly label: string
  readonly hasFocus: boolean
  readonly onChange: (step: number, isPlaying: boolean) => void
}

interface Props {
  readonly label: string
  readonly guide: ReadingGuide
  readonly start?: number
  readonly waits?: boolean
  readonly language?: LanguageSwitch
  readonly mark?: (isReached: boolean) => ReactNode
  readonly onStep?: (index: number) => void
  readonly onAmen: () => void
}

const takeFocus = (button: HTMLButtonElement | null) => button?.focus()
const isSpoken = ({ linhas }: ReadingGuide) => linhas.some(({ tipo, clipe }) => tipo === 'anuncio' && clipe !== undefined && clipOf(clipe) !== undefined)

export function ReadingPrayer({ label, guide, start = 0, waits, language, mark, onStep, onAmen }: Props) {
  const { back, prefs, updatePrefs } = useApp()
  const { linhas, total, cord, titleOf, placeOf, partOf, artOf, isGlory, isTurn } = guide
  const heading = useFocusOnOpen<HTMLHeadingElement>(!language?.hasFocus)
  const arrive = useCallback(
    (step: number) => {
      if (isTurn(step)) feelTouch('dezena')
      onStep?.(step)
    },
    [isTurn, onStep],
  )
  const hasVoice = isSpoken(guide)
  const hasMeaning = linhas.some(({ sentido }) => sentido)
  const voice = hasVoice ? prefs.rosaryVoice : 'sem'
  useAmbience(PRAYER_PLAN, voice !== 'sem')
  const { stop: hushChant } = useChantPlayer()
  useEffect(() => hushChant(), [hushChant])
  const { current, step, playing, ended, leaps, toggle, goToLine, goToStep } = useReader({ lines: linhas, startStep: start, pace: prefs.rosaryPace, voice, onStep: arrive, waits })
  useImmersive(playing)
  const { resting, wake } = useResting(playing)
  const part = partOf(step)
  const inPart = ({ passo }: { readonly passo: number }) => partOf(passo) === part
  const from = linhas.findIndex(inPart)
  const to = linhas.findLastIndex(inPart) + 1
  const goBack = step > 0 ? () => goToStep(step - 1) : undefined
  const goOn = () => (step < total - 1 ? goToStep(step + 1) : onAmen())
  const swipe = useSwipe({ onLeft: goOn, onRight: goBack })
  const art = artOf(step)
  return (
    <section className="rosary-prayer" aria-label={label} style={lightOf(art)} onPointerDown={wake}>
      <h1 ref={heading} tabIndex={-1} className="only-heard">{label}</h1>
      <div className="rosary-scene" {...swipe} onClick={toggle}>
        <MysteryPainting art={art} playing={playing} glory={isGlory(step)} />
      </div>
      <header className="rosary-bar">
        <button type="button" className="glass-button" aria-label="Fechar" onClick={back}>
          <Icon name="fechar" />
        </button>
        <span>
          {language && !ended && (
            <button ref={language.hasFocus ? takeFocus : undefined} type="button" className="glass-pill" aria-label={`Língua: ${language.label}`} onClick={() => language.onChange(step, playing)}>
              {language.label}
            </button>
          )}
          <SoundButton />
        </span>
      </header>
      <Cord cord={cord} step={step} mark={mark} />
      <p className="rosary-where">{placeOf(step)}</p>
      <ReadingText lines={linhas} from={from} to={to} current={current} leaps={leaps} onPick={goToLine} />
      {hasMeaning && <p className="rosary-meaning">{linhas[current].sentido}</p>}
      <p className="only-heard" role="status">
        {ended ? 'A oração chegou ao fim.' : playing ? '' : `Em pausa. ${titleOf(step)}`}
      </p>
      {ended ? (
        <button ref={takeFocus} type="button" className="button primary big rosary-amen" onClick={onAmen}>
          Amém
        </button>
      ) : (
        <ReadingControls
          playing={playing}
          resting={resting}
          pace={prefs.rosaryPace}
          voice={voice}
          hasVoice={hasVoice}
          onToggle={toggle}
          onBack={goBack}
          onNext={goOn}
          onPace={(pace) => updatePrefs((current) => setRosaryPace(current, pace))}
          onVoice={(next) => updatePrefs((current) => setRosaryVoice(current, next))}
        />
      )}
    </section>
  )
}
