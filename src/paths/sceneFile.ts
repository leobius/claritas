import type { PathScene } from './types'

export function sceneFile(scene: PathScene): string {
  return `/imagens/cenas/${scene}.webp`
}
