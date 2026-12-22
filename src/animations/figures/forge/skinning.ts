import { FOREARM, HAND, SHIN, THIGH, UPPER_ARM } from '../../body'
import type { SkinRule } from './pieces'
import { segmentDistance, type Point3 } from './sdf'
import { B, type BoneId, type Rig } from '../skeleton'

export const INFLUENCES = 4
const DEFAULT_SOFTNESS = 4e-4

type Segment = readonly [Point3, Point3]

export interface VertexSkin {
  readonly bones: readonly number[]
  readonly weights: readonly number[]
}

export type Segments = Readonly<Record<BoneId, Segment>>

export function boneSegments(rig: Rig): Segments {
  const down = (bone: BoneId, length: number): Segment => [rig.at(bone), rig.at(bone, 0, -length)]
  const foot = (bone: BoneId): Segment => [rig.at(bone), rig.at(bone, 0, -0.03, 0.12)]
  return {
    [B.Root]: [rig.at(B.Root, -0.05), rig.at(B.Root, 0.05)],
    [B.Spine]: [rig.at(B.Spine, 0, 0.12), rig.at(B.Spine, 0, 0.42)],
    [B.Head]: [rig.at(B.Head, 0, 0.05), rig.at(B.Head, 0, 0.18)],
    [B.HipL]: down(B.HipL, THIGH),
    [B.KneeL]: down(B.KneeL, SHIN),
    [B.FootL]: foot(B.FootL),
    [B.HipR]: down(B.HipR, THIGH),
    [B.KneeR]: down(B.KneeR, SHIN),
    [B.FootR]: foot(B.FootR),
    [B.ShoulderL]: down(B.ShoulderL, UPPER_ARM),
    [B.ElbowL]: down(B.ElbowL, FOREARM),
    [B.HandL]: down(B.HandL, HAND),
    [B.ShoulderR]: down(B.ShoulderR, UPPER_ARM),
    [B.ElbowR]: down(B.ElbowR, FOREARM),
    [B.HandR]: down(B.HandR, HAND),
    [B.Prop]: [rig.at(B.Prop), rig.at(B.Prop)],
  }
}

const LEFT_LEG: readonly BoneId[] = [B.HipL, B.KneeL, B.FootL]
const RIGHT_LEG: readonly BoneId[] = [B.HipR, B.KneeR, B.FootR]

export function skinVertex(point: Point3, rule: SkinRule, segments: Segments): VertexSkin {
  const otherLeg = point[0] >= 0 ? RIGHT_LEG : LEFT_LEG
  const softness = rule.softness ?? DEFAULT_SOFTNESS
  const nearest = rule.bones
    .filter((bone) => !rule.splitLegs || !otherLeg.includes(bone))
    .map((bone) => ({ bone, weight: 1 / (segmentDistance(point, ...segments[bone]).distance ** 2 + softness) ** 3 }))
    .sort((a, b) => b.weight - a.weight)
    .slice(0, INFLUENCES)
  const total = nearest.reduce((sum, { weight }) => sum + weight, 0)
  const slots = Array.from({ length: INFLUENCES }, (_, i) => nearest[i])
  return {
    bones: slots.map((slot) => slot?.bone ?? 0),
    weights: slots.map((slot) => (slot ? slot.weight / total : 0)),
  }
}
