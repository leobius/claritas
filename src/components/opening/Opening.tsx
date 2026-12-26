import { useCallback, useState, type MouseEvent } from 'react'
import { useBackHandler } from '../../app/backHandlers'
import { AppContext, useApp } from '../../app/context'
import { feelTouch } from '../../app/presence'
import { useCloud } from '../../cloud/client'
import type { Point } from '../../design/glass'
import type { Page } from '../../navigation/routes'
import { faceOf, paintingOf } from '../../content/artLight'
import { saintById } from '../../saints'
import { coverOf } from '../../saints/encontros'
import { ParentsScreen } from '../help/ParentsScreen'
import { StainedGlass } from '../encounter/StainedGlass'
import { firstPage } from '../../paths/nextStep'
import { sceneFile } from '../../paths/sceneFile'
import type { Motive } from '../../storage/journey'
import { AccountStep } from './AccountStep'
import { FIRST_LIVES } from './lives'
import { Motives } from './Motives'
import { OpeningTitle } from './OpeningTitle'

export interface Arrival {
  readonly page?: Page
  readonly motivo?: Motive
}

interface Props {
  readonly onFinish: (arrival?: Arrival) => void
}

type Stage = 'entrada' | 'conta' | 'motivo' | 'vidas'

const DOOR_FOCUS: Point = { x: 0.5, y: 0.42 }

function touchOf(event: MouseEvent<HTMLElement>): Point {
  const box = event.currentTarget.getBoundingClientRect()
  return event.detail === 0 ? DOOR_FOCUS : { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height }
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
            <OpeningTitle>A luz é Cristo. Os santos são o vidro.</OpeningTitle>
            <p className="opening-text">Aqui você conhece gente que deixou essa luz passar, aprende a rezar e entende a Missa. É gratuito e funciona sem internet.</p>
          </div>
        ) : (
          <div key="porta" className="opening-step">
            <p className="opening-name">Claritas</p>
            <OpeningTitle>Pode entrar. Não precisa saber rezar.</OpeningTitle>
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
        <OpeningTitle>Quem você quer conhecer primeiro?</OpeningTitle>
        <ul className="opening-lives">
          {FIRST_LIVES.map((id) => {
            const saint = saintById(id)
            const art = saint && paintingOf(saint)
            const cover = coverOf(id)
            return (
              cover && (
                <li key={id}>
                  <button type="button" className="opening-life" onClick={() => onFinish({ page: { kind: 'encontro', id } })}>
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
  const [stage, setStage] = useState<Stage>('entrada')
  const [reading, setReading] = useState(false)
  const [isSkipping, setIsSkipping] = useState(false)
  const { session } = useCloud()
  const canHaveAccount = session.status === 'fora' || session.status === 'sem-perfil'
  const stopReading = useCallback(() => setReading(false), [])
  const isInside = stage !== 'entrada'
  useBackHandler(reading, stopReading)
  useBackHandler(isInside, () => setStage(stage === 'vidas' ? 'motivo' : 'entrada'))
  const light = (point: Point) => {
    setTouch(point)
    feelTouch('luz')
  }
  const goOn = (skips: boolean) => {
    setIsSkipping(skips)
    if (canHaveAccount) setStage('conta')
    else if (skips) onFinish()
    else setStage('motivo')
  }
  if (reading) {
    return (
      <div className="opening is-reading" role="dialog" aria-modal="true" aria-label="Para pais e responsáveis">
        <ParentsReading onClose={stopReading} />
      </div>
    )
  }
  return (
    <div className={['opening', (isInside || touch) && 'is-lit', isInside && 'is-people'].filter(Boolean).join(' ')} role="dialog" aria-modal="true" aria-label="Entrada da Claritas">
      {stage === 'entrada' && (
        <>
          <button type="button" className="glass-pill opening-skip" onClick={() => goOn(true)}>
            Pular
          </button>
          <Door touch={touch} onLight={light} onContinue={() => goOn(false)} onParents={() => setReading(true)} />
        </>
      )}
      {stage === 'conta' && <AccountStep key="conta" onDone={() => (isSkipping ? onFinish() : setStage('motivo'))} />}
      {stage === 'motivo' && <Motives key="motivo" onChoose={(motivo) => onFinish({ motivo, page: firstPage(motivo) })} onLook={() => setStage('vidas')} />}
      {stage === 'vidas' && <Lives key="vidas" onFinish={onFinish} />}
    </div>
  )
}
