import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { useFollow } from '../../app/useFollow'
import { pathById } from '../../paths'
import type { GuidedPath, PathId } from '../../paths/types'
import { ImmersiveFrame } from '../immersive/ImmersiveFrame'
import { pathViews, type PathView } from './pathScreens'
import { SceneArt } from './SceneArt'

function View({ view }: { readonly view: PathView }) {
  const follow = useFollow()
  const { veja } = view
  return (
    <>
      <h2 className="immersive-title is-question">{view.titulo}</h2>
      <p className="immersive-reading is-guide">{view.texto}</p>
      {view.dizer && (
        <blockquote className="path-say">
          <small>Você pode dizer assim</small>
          {view.dizer}
        </blockquote>
      )}
      {view.nota && <p className="path-note">{view.nota}</p>}
      {veja && (
        <button type="button" className="button secondary path-more" onClick={() => follow(veja.leva)}>
          {veja.rotulo}
        </button>
      )}
    </>
  )
}

function Sources({ path }: { readonly path: GuidedPath }) {
  return (
    <details className="path-sources">
      <summary>Fontes</summary>
      <ul>
        {path.fontes.map((source) => (
          <li key={source}>{source}</li>
        ))}
      </ul>
    </details>
  )
}

function Path({ path }: { readonly path: GuidedPath }) {
  const { back } = useApp()
  const follow = useFollow()
  const views = useMemo(() => pathViews(path), [path])
  const [index, setIndex] = useState(0)
  const view = views[index]
  const isLast = index === views.length - 1
  const [first, ...others] = path.fim.acoes
  return (
    <ImmersiveFrame
      label={path.titulo}
      index={index}
      total={views.length}
      compactArt
      art={<SceneArt scene={view.cena} />}
      onClose={back}
      onBack={index > 0 ? () => setIndex(index - 1) : undefined}
      next={isLast ? { label: first.rotulo, onClick: () => follow(first.leva) } : { label: index === 0 ? 'Começar' : 'Continuar', onClick: () => setIndex(index + 1) }}
      extra={
        isLast &&
        others.map((action) => (
          <button key={action.rotulo} type="button" className="button secondary big" onClick={() => follow(action.leva)}>
            {action.rotulo}
          </button>
        ))
      }
    >
      <View view={view} />
      {isLast && <Sources path={path} />}
    </ImmersiveFrame>
  )
}

export function PathScreen({ id }: { readonly id: PathId }) {
  const path = pathById(id)
  if (!path) throw new Error(`Caminho sem texto: ${id}`)
  return <Path path={path} />
}
