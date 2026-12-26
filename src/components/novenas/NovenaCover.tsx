import { useState } from 'react'
import { useApp } from '../../app/context'
import { useFocusOnOpen } from '../../app/useFocusOnOpen'
import { focusOf } from '../../content/artLight'
import { nextSeason } from '../../novenas/season'
import { seasonSpan } from '../../novenas/seasonText'
import { openedDays, type NovenaState } from '../../novenas/state'
import type { Novena } from '../../novenas/types'
import { prayerById } from '../../prayers'
import { PaintingViewer } from '../home/PaintingViewer'
import { savedTypeOf } from '../prayers/categories'
import { Icon } from '../ui/Icon'
import { SaveButton } from '../ui/SaveButton'
import { NovenaActions } from './NovenaActions'
import { NovenaGarland } from './NovenaGarland'

const HEADROOM = 6

interface Props {
  readonly novena: Novena
  readonly state: NovenaState
  readonly startDate?: string
}

export function NovenaCover({ novena, state, startDate }: Props) {
  const { back, todayKey } = useApp()
  const heading = useFocusOnOpen<HTMLHeadingElement>()
  const [isViewing, setViewing] = useState(false)
  const { titulo, gancho, imagens, simbolo, dias } = novena
  const season = nextSeason(novena, todayKey)
  const prayer = prayerById(novena.id)
  return (
    <header className="saint-cover novena-cover">
      <div className="saint-cover-art">
        <img src={imagens.capa.arquivo} alt={imagens.capa.titulo} style={{ objectPosition: focusOf(imagens.capa, HEADROOM) }} decoding="async" />
      </div>
      <div className="saint-cover-bar">
        <button type="button" className="glass-button" onClick={back} aria-label="Voltar">
          <Icon name="voltar" />
        </button>
        <span className="saint-cover-tools">
          <button type="button" className="glass-button" aria-label="Ver a pintura inteira" onClick={() => setViewing(true)}>
            <Icon name="quadro" />
          </button>
          {prayer && <SaveButton type={savedTypeOf(prayer)} id={novena.id} compact />}
        </span>
      </div>
      <div className="saint-cover-text novena-cover-text">
        <p className="novena-span">{seasonSpan(novena, season)}</p>
        <h1 ref={heading} tabIndex={-1}>
          {titulo}
        </h1>
        <p className="novena-hook">{gancho}</p>
        <NovenaGarland symbol={simbolo} length={dias} opened={openedDays(state, dias)} today={state.tipo === 'hoje' ? state.dia : null} />
        <NovenaActions novena={novena} state={state} season={season} startDate={startDate} />
      </div>
      <PaintingViewer art={imagens.capa} open={isViewing} onClose={() => setViewing(false)} />
    </header>
  )
}
