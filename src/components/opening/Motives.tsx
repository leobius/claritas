import { useApp } from '../../app/context'
import { sceneFile } from '../../paths/sceneFile'
import type { PathScene } from '../../paths/types'
import type { Motive } from '../../storage/journey'
import { OpeningTitle } from './OpeningTitle'

interface Option {
  readonly id: Motive
  readonly texto: string
  readonly cena: PathScene
}

const OPTIONS: readonly Option[] = [
  { id: 'primeira-vez', texto: 'Nunca fui à Missa', cena: 'porta' },
  { id: 'voltar', texto: 'Quero voltar para a Igreja', cena: 'banco' },
  { id: 'rezar', texto: 'Quero aprender a rezar', cena: 'noite' },
  { id: 'fundo', texto: 'Já vou à Missa', cena: 'altar' },
]

interface Props {
  readonly onChoose: (motive: Motive) => void
  readonly onLook: () => void
}

export function Motives({ onChoose, onLook }: Props) {
  const { todayKey } = useApp()
  return (
    <div className="opening-body">
      <div className="opening-step">
        <OpeningTitle>O que trouxe você aqui?</OpeningTitle>
        <ul className="opening-lives">
          {OPTIONS.map(({ id, texto, cena }) => (
            <li key={id}>
              <button type="button" className="opening-life is-short" onClick={() => onChoose(id)}>
                <img src={sceneFile(cena, todayKey)} alt="" />
                <span>{texto}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className="button secondary big" onClick={onLook}>
        Vim conhecer
      </button>
    </div>
  )
}
