import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { stableShuffle } from '../../design/random'
import { TOPICS } from '../../learn/topics'
import { pathById } from '../../paths'
import type { GuidedPath, PathId, PathScene } from '../../paths/types'
import { QUESTIONS } from '../../questions'
import { sceneFile } from '../../paths/sceneFile'
import { CHAPTERS } from '../../customs'
import { customsOfSeason } from '../../customs/season'
import { CustomShelf } from '../customs/CustomShelf'
import { QuestionList } from '../questions/QuestionsScreen'
import { PageHeader } from '../ui/PageHeader'
import { TileGrid } from '../ui/TileGrid'

const ROSARY_TILE = { id: 'terco', label: 'Terço e Rosário', icon: 'terco' } as const
const THEMES = [...TOPICS.slice(0, 2), ROSARY_TILE, ...TOPICS.slice(2)]
const FIRST_PATH = 'primeira-vez'
const QUESTIONS_SHOWN = 3
const SHELF: readonly { readonly id: PathId; readonly scene: PathScene }[] = [
  { id: 'comecar-a-rezar', scene: 'banco' },
  { id: 'voltar', scene: 'confissao' },
  { id: 'quero-ser-batizado', scene: 'nave' },
  { id: 'depois-da-primeira', scene: 'povo' },
  { id: 'diante-do-sacrario', scene: 'noite' },
  { id: 'um-mes-depois', scene: 'comunhao' },
  { id: 'meu-lugar', scene: 'leitura' },
  { id: 'esfriou', scene: 'sacrario' },
  { id: 'antes-da-prova', scene: 'lamparina' },
]

function FirstTime({ path }: { readonly path: GuidedPath }) {
  const { open, todayKey } = useApp()
  return (
    <button type="button" className="first-path" onClick={() => open({ kind: 'caminho', id: path.id })}>
      <img src={sceneFile(path.abertura.cena, todayKey)} alt="" />
      <span className="first-path-text">
        <strong>{path.titulo}</strong>
        <span>{path.chamada}</span>
      </span>
    </button>
  )
}

function PathShelf() {
  const { open, todayKey } = useApp()
  return (
    <section className="saints-block">
      <h2>Um passo de cada vez</h2>
      <ul className="path-shelf">
        {SHELF.map(({ id, scene }) => (
          <li key={id}>
            <button type="button" className="path-card" onClick={() => open({ kind: 'caminho', id })}>
              <img src={sceneFile(scene, todayKey)} alt="" loading="lazy" />
              <strong>{pathById(id)?.titulo}</strong>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function QuestionsBlock() {
  const { open, todayKey } = useApp()
  const shown = useMemo(() => stableShuffle(QUESTIONS, (question) => `${todayKey}${question.id}`).slice(0, QUESTIONS_SHOWN), [todayKey])
  if (shown.length === 0) return null
  return (
    <section className="saints-block">
      <h2>Perguntas que muita gente tem</h2>
      <QuestionList questions={shown} />
      <button type="button" className="button secondary" onClick={() => open({ kind: 'perguntas' })}>
        Ver todas
      </button>
    </section>
  )
}

function CustomsBlock() {
  const { open, todayKey } = useApp()
  const now = useMemo(() => customsOfSeason(todayKey), [todayKey])
  return (
    <section className="saints-block">
      <h2>Costumes e tradições</h2>
      <p className="path-note">O que nossos avós faziam, para voltar a ser vivido.</p>
      <CustomShelf customs={now.length > 0 ? now : CHAPTERS[0].costumes} />
      <button type="button" className="button secondary" onClick={() => open({ kind: 'costumes' })}>
        Ver todos
      </button>
    </section>
  )
}

export function LearnScreen() {
  const { open } = useApp()
  const first = pathById(FIRST_PATH)
  return (
    <section className="page learn-home">
      <PageHeader title="Aprender" />
      {first && <FirstTime path={first} />}
      <section className="saints-block">
        <h2>Temas</h2>
        <TileGrid label="Temas" tiles={THEMES} value={null} onChange={(id) => open(id === 'terco' ? { kind: 'terco' } : { kind: 'tema', id })} className="topic-picker" />
      </section>
      <PathShelf />
      <CustomsBlock />
      <QuestionsBlock />
    </section>
  )
}
