import { sceneFile } from '../../paths/sceneFile'
import type { PathScene } from '../../paths/types'

export function SceneArt({ scene }: { readonly scene: PathScene }) {
  return <img key={scene} className="scene-still" src={sceneFile(scene)} alt="" />
}
