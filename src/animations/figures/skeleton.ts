import { Bone, Vector3 } from 'three'
import { FOREARM, NECK, SHIN, SHOULDER, SPINE_BASE, THIGH, UPPER_ARM } from '../body'
import type { Point3 } from './forge/sdf'

const HIP_SPREAD = 0.092
export const LEG_SPREAD = 0.14
const DOWN = new Vector3(0, -1, 0)
const BIND_ARM = new Vector3(0.62, -0.78, 0).normalize()

export const B = {
  Root: 0,
  HipL: 1,
  KneeL: 2,
  FootL: 3,
  HipR: 4,
  KneeR: 5,
  FootR: 6,
  Spine: 7,
  Head: 8,
  ShoulderL: 9,
  ElbowL: 10,
  HandL: 11,
  ShoulderR: 12,
  ElbowR: 13,
  HandR: 14,
  Prop: 15,
} as const

export type BoneId = (typeof B)[keyof typeof B]

export interface SideBones {
  readonly sign: 1 | -1
  readonly hip: BoneId
  readonly knee: BoneId
  readonly foot: BoneId
  readonly shoulder: BoneId
  readonly elbow: BoneId
  readonly hand: BoneId
}

export const LEFT: SideBones = { sign: 1, hip: B.HipL, knee: B.KneeL, foot: B.FootL, shoulder: B.ShoulderL, elbow: B.ElbowL, hand: B.HandL }
export const RIGHT: SideBones = { sign: -1, hip: B.HipR, knee: B.KneeR, foot: B.FootR, shoulder: B.ShoulderR, elbow: B.ElbowR, hand: B.HandR }
export const SIDES = [LEFT, RIGHT] as const

const JOINTS: readonly (readonly [BoneId, BoneId | null, Point3])[] = [
  [B.Root, null, [0, 0, 0]],
  [B.HipL, B.Root, [HIP_SPREAD, 0, 0]],
  [B.KneeL, B.HipL, [0, -THIGH, 0]],
  [B.FootL, B.KneeL, [0, -SHIN, 0]],
  [B.HipR, B.Root, [-HIP_SPREAD, 0, 0]],
  [B.KneeR, B.HipR, [0, -THIGH, 0]],
  [B.FootR, B.KneeR, [0, -SHIN, 0]],
  [B.Spine, B.Root, [0, SPINE_BASE, 0]],
  [B.Head, B.Spine, [0, NECK, 0]],
  [B.ShoulderL, B.Spine, [SHOULDER.x, SHOULDER.y, 0]],
  [B.ElbowL, B.ShoulderL, [0, -UPPER_ARM, 0]],
  [B.HandL, B.ElbowL, [0, -FOREARM, 0]],
  [B.ShoulderR, B.Spine, [-SHOULDER.x, SHOULDER.y, 0]],
  [B.ElbowR, B.ShoulderR, [0, -UPPER_ARM, 0]],
  [B.HandR, B.ElbowR, [0, -FOREARM, 0]],
  [B.Prop, B.Spine, [0, 0, 0]],
]

export function createBones(): readonly Bone[] {
  const bones = JOINTS.map(([, , offset]) => {
    const bone = new Bone()
    bone.position.set(...offset)
    return bone
  })
  JOINTS.forEach(([id, parent]) => {
    if (parent !== null) bones[parent].add(bones[id])
  })
  return bones
}

export function setBindPose(bones: readonly Bone[], legSpread: number): void {
  for (const side of SIDES) {
    bones[side.shoulder].quaternion.setFromUnitVectors(DOWN, new Vector3(side.sign * BIND_ARM.x, BIND_ARM.y, 0))
    bones[side.hip].rotation.set(0, 0, side.sign * legSpread)
  }
  bones[B.Root].updateMatrixWorld(true)
}

export function clearBindPose(bones: readonly Bone[]): void {
  for (const side of SIDES) bones[side.hip].rotation.set(0, 0, 0)
}

export class Rig {
  private readonly bones: readonly Bone[]
  private readonly scratch = new Vector3()

  constructor(legSpread: number) {
    this.bones = createBones()
    setBindPose(this.bones, legSpread)
  }

  at(bone: BoneId, x = 0, y = 0, z = 0): Point3 {
    const v = this.bones[bone].localToWorld(this.scratch.set(x, y, z))
    return [v.x, v.y, v.z]
  }
}
