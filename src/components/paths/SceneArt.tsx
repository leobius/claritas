import { useApp } from '../../app/context'
import { sceneFile } from '../../paths/sceneFile'
import type { PathScene } from '../../paths/types'

export function SceneArt({ scene }: { readonly scene: PathScene }) {
  const { todayKey } = useApp()
  return <img key={scene} className="scene-still" src={sceneFile(scene, todayKey)} alt="" />
}
