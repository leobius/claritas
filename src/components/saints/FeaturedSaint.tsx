import { useMemo, useState, type MouseEvent } from 'react'
import { feelTouch } from '../../app/presence'
import { useApp } from '../../app/context'
import { artLight, lightOf, paintingOf } from '../../content/artLight'
import type { Point } from '../../design/glass'
import { saintById } from '../../saints'
import type { EncounterCover } from '../../saints/encontros/types'
import type { Saint } from '../../saints/types'
import { hasMet } from '../../storage/encounters'
import { StainedGlass } from '../encounter/StainedGlass'
import { SaintArt } from './SaintArt'

const PERCENT = 100

function touchOf(event: MouseEvent<HTMLElement>, fallback: Point): Point {
  const box = event.currentTarget.getBoundingClientRect()
  if (event.detail === 0 || box.width === 0) return fallback
  return { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height }
}

function Window({ saint, cover }: { readonly saint: Saint; readonly cover: EncounterCover }) {
  const { met, meet, open } = useApp()
  const art = paintingOf(saint)
  const [wasOpen] = useState(() => !art || hasMet(met, saint.id))
  const [touch, setTouch] = useState<Point | null>(null)
  const focus = useMemo<Point>(() => {
    const [x, y] = artLight(art).foco
    return { x: x / PERCENT, y: y / PERCENT }
  }, [art])
  const isOpen = wasOpen || touch !== null
  const light = (point: Point) => {
    if (isOpen) return open({ kind: 'encontro', id: saint.id })
    setTouch(point)
    feelTouch('luz')
    meet(saint.id)
  }
  return (
    <section className={isOpen ? 'featured is-open' : 'featured'} aria-labelledby="featured-title" style={lightOf(art)}>
      <button type="button" className="featured-window" tabIndex={-1} aria-hidden="true" onClick={(event) => light(touchOf(event, focus))}>
        <SaintArt saint={saint} />
        {art && !wasOpen && <StainedGlass src={art.arquivo} seed={saint.id} focus={focus} touch={touch} />}
      </button>
      <div className="featured-text" aria-live="polite">
        <div key={isOpen ? 'aberto' : 'fechado'} className="featured-step">
          <p className="featured-place">{isOpen ? cover.onde : 'Para conhecer hoje'}</p>
          <h2 id="featured-title" className={isOpen ? 'featured-name' : 'featured-hook'}>
            {isOpen ? saint.nome : cover.gancho}
          </h2>
          {isOpen && <p className="featured-turn">{cover.virada}</p>}
        </div>
      </div>
      <button type="button" className="button primary big" onClick={() => light(focus)}>
        {isOpen ? 'Conhecer a história' : 'Acender o vitral'}
      </button>
      {art && isOpen && (
        <p className="featured-credit">
          {art.titulo}, {art.autor}
        </p>
      )}
    </section>
  )
}

export function FeaturedSaint({ cover }: { readonly cover: EncounterCover }) {
  const saint = saintById(cover.id)
  return saint ? <Window key={cover.id} saint={saint} cover={cover} /> : null
}
