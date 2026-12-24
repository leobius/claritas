import { useEffect, useMemo, useState } from 'react'
import { useAmbience } from '../../ambience/context'
import { useApp } from '../../app/context'
import { feelTouch } from '../../app/presence'
import { useReadingPlace } from '../../app/useReadingPlace'
import { SILENT_NIGHT } from '../../chants/carols'
import { useChantPlayer } from '../../chants/context'
import { prayerById } from '../../prayers'
import type { GuidedPrayer } from '../../prayers/data/guiadas'
import { passagesOf, spokenTexts } from '../../prayers/spoken'
import { childView, readingEnd, tableViews, type TableView } from '../../prayers/tableGuide'
import { recordedClip } from '../../specials'
import { withChildInCrib } from '../../specials/crib'
import { loadGestures, persistGestures } from '../../storage/specialGestures'
import { SingAlong } from '../chants/SingAlong'
import { SongButton } from '../chants/SongButton'
import { SongCredit } from '../chants/SongCredit'
import { ImmersiveFrame } from '../immersive/ImmersiveFrame'
import { CribScene } from '../specials/CribScene'
import { SourceText } from '../ui/SourceText'
import { SpokenPassage } from './SpokenPassage'
import '../../styles/table.css'

const FROM_THE_START = ['familia', 'animais', 'lanterna']
const AFTER_THE_GOSPEL = [...FROM_THE_START, 'estrela', 'pastores', 'ovelhas']
const CHILD_CAME = 'O Menino nasceu. Vinde, adoremos!'

function WordsToSay({ view: { step, leitura } }: { readonly view: TableView }) {
  const prayer = step.prayerId ? prayerById(step.prayerId) : undefined
  const texts = [...leitura, ...(step.oracao ? [step.oracao] : []), ...(prayer?.texto ?? [])]
  if (texts.length === 0) return null
  const passage = prayer ? passagesOf(prayer)[0] : spokenTexts(texts, recordedClip)
  return (
    <section className={leitura.length > 0 ? 'prayer-text is-reading' : 'prayer-text'} aria-label={leitura.length > 0 ? 'Para ler em voz alta' : 'Para rezar'}>
      <SpokenPassage passage={passage} verses={texts.map((pt) => ({ pt }))} />
    </section>
  )
}

interface MangerProps {
  readonly isHere: boolean
  readonly onPlace: () => void
}

function MangerMoment({ isHere, onPlace }: MangerProps) {
  if (isHere) {
    return (
      <div className="table-came">
        <p>{CHILD_CAME}</p>
        <SongButton song={SILENT_NIGHT} />
      </div>
    )
  }
  return (
    <button type="button" className="button primary table-manger" onClick={onPlace}>
      Colocar o Menino na manjedoura
    </button>
  )
}

export function TableGuide({ guided }: { readonly guided: GuidedPrayer }) {
  const { back, todayKey } = useApp()
  const { stop: hushMusic } = useChantPlayer()
  useAmbience()
  const views = useMemo(() => tableViews(guided), [guided])
  const { index, isResumed, goTo, leave } = useReadingPlace('guiada', guided.id, views.length)
  const view = views[index]
  const { step, parte, partes } = view
  const arrival = childView(views)
  const [isPlaced, setIsPlaced] = useState(() => index > arrival)
  const isMoment = index === arrival
  const isLast = index === views.length - 1
  const here = useMemo(() => new Set(index >= readingEnd(views) ? AFTER_THE_GOSPEL : FROM_THE_START), [index, views])

  // Em tela cheia o tocador some: a oração começa em silêncio, e a música do Menino fica no passo dele.
  useEffect(() => hushMusic(), [hushMusic])

  const settleChild = () => {
    setIsPlaced(true)
    persistGestures(withChildInCrib(loadGestures(), todayKey, new Date().getHours()))
  }
  const place = () => {
    settleChild()
    feelTouch('luz')
  }
  const move = (next: number) => {
    if (next < arrival) setIsPlaced(false)
    if (next > arrival) settleChild()
    hushMusic()
    goTo(next)
  }
  const finish = () => {
    leave()
    back()
  }
  const speaker = [step.quem, partes > 1 && `${parte + 1} de ${partes}`].filter(Boolean).join(' · ')
  return (
    <ImmersiveFrame
      label={guided.titulo}
      index={index}
      total={views.length}
      compactArt
      hasSound
      onArt={isMoment && !isPlaced ? place : null}
      art={
        <div className="table-scene">
          <CribScene here={here} childArrived={isPlaced} magi={false} isWaiting={isMoment && !isPlaced} />
        </div>
      }
      onClose={back}
      onBack={index > 0 ? () => move(index - 1) : undefined}
      next={isLast ? { label: 'Amém', onClick: finish } : { label: 'Continuar', onClick: () => move(index + 1) }}
      extra={
        isResumed && (
          <button type="button" className="button secondary" onClick={() => move(0)}>
            Começar do início
          </button>
        )
      }
    >
      <h2 className="immersive-title table-title">{step.titulo}</h2>
      {parte === 0 && <p className="table-guide">{step.instrucao}</p>}
      {isMoment && !step.leitura && <MangerMoment isHere={isPlaced} onPlace={place} />}
      {speaker && <p className="immersive-label table-speaker">{speaker}</p>}
      <WordsToSay view={view} />
      {isMoment && step.leitura && <MangerMoment isHere={isPlaced} onPlace={place} />}
      <p className="only-heard" role="status">{isMoment && isPlaced && CHILD_CAME}</p>
      {step.momento === 'canto' && (
        <section className="prayer-text table-song" aria-label="Para cantar">
          <SingAlong />
          <SongCredit song={SILENT_NIGHT} />
        </section>
      )}
      {isLast && (
        <details className="path-sources">
          <summary>Fontes</summary>
          <p>
            <SourceText source={guided.fonte} />
          </p>
        </details>
      )}
    </ImmersiveFrame>
  )
}
