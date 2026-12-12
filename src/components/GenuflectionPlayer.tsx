import { ANIMATIONS } from '../animations/registry'
import { AnimationPlayer } from './AnimationPlayer'

export function GenuflectionPlayer() {
  return <AnimationPlayer entry={ANIMATIONS[0]} />
}
