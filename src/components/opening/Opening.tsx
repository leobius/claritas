import { useCallback, useState, type MouseEvent, type ReactNode } from 'react'
import { useBackHandler } from '../../app/backHandlers'
import { AppContext, useApp } from '../../app/context'
import { feelTouch } from '../../app/presence'
import { useFocusOnOpen } from '../../app/useFocusOnOpen'
import type { Point } from '../../design/glass'
import type { Page } from '../../navigation/routes'
import { faceOf, paintingOf } from '../../content/artLight'
import { saintById } from '../../saints'
import { coverOf } from '../../saints/encontros'
import { ParentsScreen } from '../help/ParentsScreen'
import { StainedGlass } from '../encounter/StainedGlass'
import { sceneFile } from '../../paths/sceneFile'
import { FIRST_LIVES } from './lives'

interface Props {
  readonly onFinish: (page?: Page) => void
}

type Step = 'porta' | 'luz' | 'vidas'

const DOOR_FOCUS: Point = { x: 0.5, y: 0.42 }

function touchOf(event: MouseEvent<HTMLElement>): Point {
  const box = event.currentTarget.getBoundingClientRect()
  return event.detail === 0 ? DOOR_FOCUS : { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height }
}

function Title({ children }: { readonly children: ReactNode }) {
  const heading = useFocusOnOpen<HTMLHeadingElement>()
  return (
    <h1 ref={heading} tabIndex={-1} className="opening-title">
      {children}
    </h1>
  )
}

interface DoorProps {
  readonly touch: Point | null
  readonly onLight: (point: Point) => void
  readonly onContinue: () => void
  readonly onParents: () => void
}

function Door({ touch, onLight, onContinue, onParents }: DoorProps) {
  const { todayKey } = useApp()
  const door = sceneFile('porta', todayKey)
  return (
    <>
      <button type="button" className="opening-window" tabIndex={-1} aria-hidden="true" disabled={touch !== null} onClick={(event) => onLight(touchOf(event))}>
        <img src={door} alt="" />
        <StainedGlass src={door} seed="porta" focus={DOOR_FOCUS} touch={touch} />
      </button>
      <div className="opening-body">
        {touch ? (
          <div key="luz" className="opening-step">
            <Title>A luz é Cristo. Os santos são o vidro.</Title>
            <p className="opening-text">Aqui você conhece gente que deixou essa luz passar, aprende a rezar e entende a Missa. É gratuito e funciona sem internet.</p>
          </div>
        ) : (
          <div key="porta" className="opening-step">
            <p className="opening-name">Claritas</p>
            <Title>Pode entrar. Não precisa saber rezar.</Title>
          </div>
        )}
        <button type="button" className="button primary big" onClick={touch ? onContinue : () => onLight(DOOR_FOCUS)}>
          {touch ? 'Continuar' : 'Entrar'}
        </button>
        <button type="button" className="button ghost small" onClick={onParents}>
          Para pais e responsáveis
        </button>
      </div>
    </>
  )
}

function Lives({ onFinish }: Props) {
  return (
    <div className="opening-body">
      <div className="opening-step">
        <Title>Quem você quer conhecer primeiro?</Title>
        <ul className="opening-lives">
          {FIRST_LIVES.map((id) => {
            const saint = saintById(id)
            const art = saint && paintingOf(saint)
            const cover = coverOf(id)
            return (
              cover && (
                <li key={id}>
                  <button type="button" className="opening-life" onClick={() => onFinish({ kind: 'encontro', id })}>
                    {art && <img src={faceOf(art)} alt="" />}
                    <span>{cover.gancho}</span>
                  </button>
                </li>
              )
            )
          })}
        </ul>
      </div>
      <button type="button" className="button secondary big" onClick={() => onFinish()}>
        Prefiro só olhar
      </button>
    </div>
  )
}

function ParentsReading({ onClose }: { readonly onClose: () => void }) {
  const app = useApp()
  const back = useCallback(() => {
    onClose()
    return true
  }, [onClose])
  return (
    <AppContext value={{ ...app, back }}>
      <ParentsScreen />
    </AppContext>
  )
}

export function Opening({ onFinish }: Props) {
  const [touch, setTouch] = useState<Point | null>(null)
  const [choosing, setChoosing] = useState(false)
  const [reading, setReading] = useState(false)
  const stopReading = useCallback(() => setReading(false), [])
  useBackHandler(reading, stopReading)
  useBackHandler(choosing, () => setChoosing(false))
  const light = (point: Point) => {
    setTouch(point)
    feelTouch('luz')
  }
  const step: Step = choosing ? 'vidas' : touch ? 'luz' : 'porta'
  if (reading) {
    return (
      <div className="opening is-reading" role="dialog" aria-modal="true" aria-label="Para pais e responsáveis">
        <ParentsReading onClose={stopReading} />
      </div>
    )
  }
  return (
    <div className={['opening', step !== 'porta' && 'is-lit', choosing && 'is-people'].filter(Boolean).join(' ')} role="dialog" aria-modal="true" aria-label="Entrada da Claritas">
      {!choosing && (
        <button type="button" className="glass-pill opening-skip" onClick={() => onFinish()}>
          Pular
        </button>
      )}
      {choosing ? <Lives onFinish={onFinish} /> : <Door touch={touch} onLight={light} onContinue={() => setChoosing(true)} onParents={() => setReading(true)} />}
    </div>
  )
}
