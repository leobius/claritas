import { useCallback, useEffect, useMemo } from 'react'
import { useAmbience } from '../../ambience/context'
import { rosaryPlan } from '../../ambience/plans'
import { useApp } from '../../app/context'
import { useChantPlayer } from '../../chants/context'
import { useFocusOnOpen } from '../../app/useFocusOnOpen'
import { feelTouch } from '../../app/presence'
import { lightOf } from '../../content/artLight'
import { largeMysteryArt } from '../../content/learn/mysteryArt'
import type { RosaryStep } from '../../content/learn/rosaryWalk'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import type { RosaryMysterySet } from '../../prayers/types'
import { cordOf } from '../../rosary/cord'
import { rosaryScript } from '../../rosary/script'
import { useReader } from '../../rosary/useReader'
import { VOICE_CLIPS } from '../../rosary/voiceClips'
import { setRosaryPace, setRosaryVoice } from '../../storage/preferences'
import '../../styles/rosary.css'
import { useImmersive } from '../immersive/useImmersive'
import { Icon } from '../ui/Icon'
import { SoundButton } from '../ui/SoundButton'
import { Cord } from './Cord'
import { MysteryPainting } from './MysteryPainting'
import { ReadingControls } from './ReadingControls'
import { ReadingText } from './ReadingText'
import { placeName, type RosaryView } from './rosaryView'
import { useResting } from './useResting'
import { useSwipe } from './useSwipe'

interface Props {
  readonly label: string
  readonly set: RosaryMysterySet
  readonly walk: readonly RosaryStep[]
  readonly viewOf: (walk: readonly RosaryStep[], index: number) => RosaryView
  readonly intention?: string
  readonly start?: number
  readonly onStep?: (index: number) => void
  readonly onAmen: () => void
}

const takeFocus = (button: HTMLButtonElement | null) => button?.focus()
const HAS_VOICE = Object.keys(VOICE_CLIPS).length > 0

export function ReadingPrayer({ label, set, walk, viewOf, intention, start = 0, onStep, onAmen }: Props) {
  const { back, todayKey, prefs, updatePrefs } = useApp()
  const heading = useFocusOnOpen<HTMLHeadingElement>()
  const { linhas } = useMemo(() => rosaryScript(walk, set, intention), [walk, set, intention])
  const cord = useMemo(() => cordOf(walk), [walk])
  const arrive = useCallback(
    (step: number) => {
      if (!viewOf(walk, step).beads) feelTouch('dezena')
      onStep?.(step)
    },
    [walk, viewOf, onStep],
  )
  const voice = HAS_VOICE ? prefs.rosaryVoice : 'sem'
  useAmbience(rosaryPlan(liturgicalDay(fromIsoKey(todayKey))), voice !== 'sem')
  const { pause: hushChant } = useChantPlayer()
  useEffect(() => hushChant(), [hushChant])
  const { current, step, playing, ended, leaps, toggle, goToLine, goToStep } = useReader({ lines: linhas, startStep: start, pace: prefs.rosaryPace, voice, onStep: arrive })
  useImmersive(playing)
  const { resting, wake } = useResting(playing)
  const { part, mystery } = viewOf(walk, step)
  const inPart = ({ passo }: { readonly passo: number }) => viewOf(walk, passo).part === part
  const from = linhas.findIndex(inPart)
  const to = linhas.findLastIndex(inPart) + 1
  const goBack = step > 0 ? () => goToStep(step - 1) : undefined
  const goOn = () => (step < walk.length - 1 ? goToStep(step + 1) : onAmen())
  const swipe = useSwipe({ onLeft: goOn, onRight: goBack })
  const art = largeMysteryArt(set.id, mystery)
  return (
    <section className="rosary-prayer" aria-label={label} style={lightOf(art)} onPointerDown={wake}>
      <h1 ref={heading} tabIndex={-1} className="only-heard">{label}</h1>
      <div className="rosary-scene" {...swipe} onClick={toggle}>
        <MysteryPainting art={art} playing={playing} glory={walk[step].prayerId === 'gloria-ao-pai'} />
      </div>
      <header className="rosary-bar">
        <button type="button" className="glass-button" aria-label="Fechar" onClick={back}>
          <Icon name="fechar" />
        </button>
        <SoundButton />
      </header>
      <Cord cord={cord} step={step} />
      <p className="rosary-where">{placeName(walk[step])}</p>
      <ReadingText lines={linhas} from={from} to={to} current={current} leaps={leaps} onPick={goToLine} />
      <p className="only-heard" role="status">
        {ended ? 'A oração chegou ao fim.' : playing ? '' : `Em pausa. ${walk[step].titulo}`}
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
          hasVoice={HAS_VOICE}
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
