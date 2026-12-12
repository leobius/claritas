import {
  Bone,
  BoxGeometry,
  CircleGeometry,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
  IcosahedronGeometry,
  Mesh,
  Quaternion,
  Skeleton,
  SkinnedMesh,
  Uint16BufferAttribute,
  Vector3,
  type BufferGeometry,
  type Material,
} from 'three'
import { FOREARM, NECK, SHIN, SHOULDER, SPINE_BASE, THIGH, UPPER_ARM, type ArmPose, type BodyPose, type LegPose } from './body'
import type { ActorStyle } from './choreography'
import { merge, paint, type Place } from './geometryKit'

const HIP_SPREAD = 0.092
const DOWN = new Vector3(0, -1, 0)

const B = {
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
} as const

type B = (typeof B)[keyof typeof B]

const PARENT: Record<B, B | null> = {
  [B.Root]: null,
  [B.HipL]: B.Root,
  [B.KneeL]: B.HipL,
  [B.FootL]: B.KneeL,
  [B.HipR]: B.Root,
  [B.KneeR]: B.HipR,
  [B.FootR]: B.KneeR,
  [B.Spine]: B.Root,
  [B.Head]: B.Spine,
  [B.ShoulderL]: B.Spine,
  [B.ElbowL]: B.ShoulderL,
  [B.HandL]: B.ElbowL,
  [B.ShoulderR]: B.Spine,
  [B.ElbowR]: B.ShoulderR,
  [B.HandR]: B.ElbowR,
}

const OFFSET: Record<B, [number, number, number]> = {
  [B.Root]: [0, 0, 0],
  [B.HipL]: [HIP_SPREAD, 0, 0],
  [B.KneeL]: [0, -THIGH, 0],
  [B.FootL]: [0, -SHIN, 0],
  [B.HipR]: [-HIP_SPREAD, 0, 0],
  [B.KneeR]: [0, -THIGH, 0],
  [B.FootR]: [0, -SHIN, 0],
  [B.Spine]: [0, SPINE_BASE, 0],
  [B.Head]: [0, NECK, 0],
  [B.ShoulderL]: [SHOULDER.x, SHOULDER.y, 0],
  [B.ElbowL]: [0, -UPPER_ARM, 0],
  [B.HandL]: [0, -FOREARM, 0],
  [B.ShoulderR]: [-SHOULDER.x, SHOULDER.y, 0],
  [B.ElbowR]: [0, -UPPER_ARM, 0],
  [B.HandR]: [0, -FOREARM, 0],
}

const BONES = Object.values(B) as B[]

interface Palette {
  readonly top: string
  readonly trim: string
  readonly bottom: string
  readonly shoes: string
  readonly skin: string
  readonly hair: string
}

const PALETTES: Record<ActorStyle, Palette> = {
  faithful: { top: '#3f5476', trim: '#56698c', bottom: '#3b3a40', shoes: '#3a281c', skin: '#d9a982', hair: '#3b2a1d' },
  woman: { top: '#9a5a55', trim: '#f4efe4', bottom: '#4f5d78', shoes: '#2f2622', skin: '#e3b894', hair: '#5a3a24' },
  priest: { top: '#f7f4ec', trim: '#c9a24a', bottom: '#f7f4ec', shoes: '#2a2420', skin: '#dcae8c', hair: '#2e2620' },
  celebrant: { top: '#f7f4ec', trim: '#c9a24a', bottom: '#f7f4ec', shoes: '#2a2420', skin: '#dcae8c', hair: '#2e2620' },
}

type Part = readonly [B, BufferGeometry]

export const VESTMENT_BASE = '#4f7a3a'

function isClergy(style: ActorStyle): boolean {
  return style === 'priest' || style === 'celebrant'
}

function cyl(top: number, bottom: number, height: number, sides: number, color: string, place: Place): BufferGeometry {
  return paint(new CylinderGeometry(top, bottom, height, sides), color, place)
}

function box(w: number, h: number, d: number, color: string, place: Place): BufferGeometry {
  return paint(new BoxGeometry(w, h, d), color, place)
}

function legParts(hip: B, knee: B, foot: B, p: Palette, hidden: boolean): Part[] {
  const cloth = hidden ? p.top : p.bottom
  return [
    [hip, cyl(0.078, 0.06, THIGH + 0.05, 7, cloth, { y: -THIGH / 2 + 0.02 })],
    [knee, cyl(0.06, 0.06, 0.07, 7, cloth, {})],
    [knee, cyl(0.058, 0.047, SHIN, 7, cloth, { y: -SHIN / 2 })],
    [foot, cyl(0.05, 0.052, 0.045, 6, hidden ? p.top : p.bottom, { y: 0.015 })],
    [foot, box(0.095, 0.055, 0.25, p.shoes, { y: -0.042, z: 0.055 })],
    [foot, box(0.088, 0.04, 0.09, p.shoes, { y: -0.01, z: 0.125, rx: 0.32 })],
  ]
}

function armParts(shoulder: B, elbow: B, hand: B, side: number, p: Palette, wide: boolean): Part[] {
  const sleeve = wide ? 0.068 : 0.052
  return [
    [shoulder, paint(new IcosahedronGeometry(0.058, 0), p.top, { x: side * 0.008, y: -0.005 })],
    [shoulder, cyl(sleeve, sleeve * 0.85, UPPER_ARM, 7, p.top, { y: -UPPER_ARM / 2 })],
    [elbow, cyl(0.046, 0.046, 0.05, 6, p.top, {})],
    [elbow, cyl(0.045, wide ? 0.06 : 0.04, FOREARM, 7, p.top, { y: -FOREARM / 2 })],
    [elbow, cyl(0.043, 0.043, 0.03, 7, p.trim, { y: -FOREARM + 0.02 })],
    [hand, box(0.075, 0.1, 0.03, p.skin, { y: -0.05 })],
    [hand, box(0.022, 0.05, 0.025, p.skin, { x: 0, y: -0.03, z: 0.028, rx: -0.4 })],
  ]
}

const FRAME = '#8f877d'

function glasses(): Part[] {
  const bar = (w: number, h: number, x: number, y: number, z = 0.103): Part => [B.Head, box(w, h, 0.006, FRAME, { x, y, z })]
  const parts: Part[] = [bar(0.016, 0.005, 0, 0.13)]
  for (const side of [1, -1]) {
    const x = side * 0.036
    parts.push(bar(0.05, 0.006, x, 0.141), bar(0.05, 0.004, x, 0.111), bar(0.005, 0.03, side * 0.061, 0.126))
    parts.push([B.Head, box(0.005, 0.005, 0.09, FRAME, { x: side * 0.087, y: 0.136, z: 0.058 })])
  }
  return parts
}

function headParts(p: Palette, style: ActorStyle): Part[] {
  const parts: Part[] = [
    [B.Spine, cyl(0.045, 0.05, 0.11, 6, p.skin, { y: NECK + 0.02 })],
    [B.Head, paint(new IcosahedronGeometry(0.105, 1), p.skin, { y: 0.11, sx: 0.86, sy: 1.08, sz: 0.98 })],
    [B.Head, paint(new IcosahedronGeometry(0.108, 1), p.hair, isClergy(style) ? { y: 0.168, z: -0.02, sx: 0.9, sy: 0.72, sz: 0.95 } : { y: 0.15, z: -0.025, sx: 0.91, sy: 0.86, sz: 0.97 })],
    [B.Head, box(0.028, 0.042, 0.04, p.skin, { y: 0.1, z: 0.098, rx: 0.3 })],
    [B.Head, box(0.03, 0.05, 0.03, p.skin, { x: 0.09, y: 0.11 })],
    [B.Head, box(0.03, 0.05, 0.03, p.skin, { x: -0.09, y: 0.11 })],
    [B.Head, box(0.022, 0.014, 0.01, '#2b211b', { x: 0.034, y: 0.125, z: 0.094 })],
    [B.Head, box(0.022, 0.014, 0.01, '#2b211b', { x: -0.034, y: 0.125, z: 0.094 })],
    [B.Head, box(0.03, 0.008, 0.01, p.hair, { x: 0.034, y: 0.148, z: 0.094 })],
    [B.Head, box(0.03, 0.008, 0.01, p.hair, { x: -0.034, y: 0.148, z: 0.094 })],
    [B.Head, box(0.032, 0.007, 0.01, '#a8615a', { y: 0.062, z: 0.09 })],
  ]
  if (isClergy(style)) parts.push(...glasses())
  if (style === 'woman') {
    parts.push([B.Head, box(0.2, 0.26, 0.07, p.hair, { y: 0.03, z: -0.07 })])
    parts.push([B.Head, paint(new IcosahedronGeometry(0.122, 1), p.trim, { y: 0.15, z: -0.035, sx: 0.95, sy: 0.85, sz: 0.95 })])
    parts.push([B.Head, box(0.23, 0.3, 0.03, p.trim, { y: 0.02, z: -0.11 })])
  }
  return parts
}

function torsoParts(p: Palette, style: ActorStyle): Part[] {
  const parts: Part[] = [
    [B.Root, box(0.29, 0.19, 0.19, style === 'faithful' ? p.bottom : p.top, { y: 0.02 })],
    [B.Spine, cyl(0.155, 0.15, 0.2, 7, p.top, { y: 0.1, sz: 0.64 })],
    [B.Spine, cyl(0.18, 0.155, 0.24, 7, p.top, { y: 0.32, sz: 0.62 })],
    [B.Spine, cyl(0.115, 0.18, 0.05, 7, p.top, { y: 0.465, sz: 0.62 })],
  ]
  if (style === 'faithful') {
    parts.push([B.Root, box(0.3, 0.035, 0.2, '#2a2420', { y: 0.1 })])
    parts.push([B.Root, box(0.04, 0.03, 0.01, '#c9a24a', { y: 0.1, z: 0.1 })])
    parts.push([B.Spine, cyl(0.158, 0.155, 0.04, 7, p.trim, { y: 0.02, sz: 0.64 })])
    parts.push([B.Spine, cyl(0.064, 0.074, 0.05, 7, '#f4f1ea', { y: 0.49 })])
  }
  if (style === 'woman') {
    parts.push([B.Root, cyl(0.17, 0.27, 0.72, 8, p.bottom, { y: -0.3, sz: 0.85 })])
    parts.push([B.Spine, cyl(0.07, 0.08, 0.04, 7, p.trim, { y: 0.49 })])
  }
  if (isClergy(style)) {
    parts.push([B.Root, cyl(0.18, 0.3, 0.9, 8, p.top, { y: -0.42, sz: 0.85 })])
    parts.push([B.Spine, cyl(0.2, 0.42, 1.0, 8, VESTMENT_BASE, { y: -0.04, sz: 0.42 })])
    parts.push([B.Spine, box(0.07, 0.98, 0.012, '#d9b556', { y: -0.03, z: 0.09 })])
    parts.push([B.Spine, box(0.4, 0.06, 0.012, '#d9b556', { y: 0.3, z: 0.084 })])
    parts.push([B.Spine, box(0.07, 0.98, 0.012, '#d9b556', { y: -0.03, z: -0.09 })])
    parts.push([B.Spine, cyl(0.07, 0.085, 0.05, 7, p.top, { y: 0.49 })])
  }
  return parts
}

function propParts(style: ActorStyle): Part[] {
  if (style !== 'priest') return []
  return [
    [B.HandL, cyl(0.07, 0.04, 0.08, 8, '#d3ab4f', { y: -0.06, z: 0.09 })],
    [B.HandL, cyl(0.02, 0.02, 0.06, 6, '#d3ab4f', { y: -0.13, z: 0.09 })],
    [B.HandL, cyl(0.055, 0.05, 0.02, 8, '#d3ab4f', { y: -0.17, z: 0.09 })],
    [B.HandL, cyl(0.072, 0.072, 0.02, 8, '#e6c56a', { y: -0.015, z: 0.09 })],
  ]
}

function skin(parts: readonly Part[], rest: Record<B, Vector3>): BufferGeometry {
  const prepared = parts.map(([bone, geometry]) => {
    const r = rest[bone]
    geometry.translate(r.x, r.y, r.z)
    const count = geometry.getAttribute('position').count
    const index = new Uint16Array(count * 4)
    const weight = new Float32Array(count * 4)
    for (let i = 0; i < count; i++) {
      index[i * 4] = bone
      weight[i * 4] = 1
    }
    geometry.setAttribute('skinIndex', new Uint16BufferAttribute(index, 4))
    geometry.setAttribute('skinWeight', new Float32BufferAttribute(weight, 4))
    return geometry
  })
  return merge(prepared)
}

export interface Figure {
  readonly mesh: SkinnedMesh
  readonly bones: readonly Bone[]
  readonly host: Mesh | null
  readonly vestment: readonly number[]
}

function vestmentVertices(geometry: BufferGeometry, clergy: boolean): number[] {
  if (!clergy) return []
  const base = new Color(VESTMENT_BASE)
  const colors = geometry.getAttribute('color')
  const out: number[] = []
  for (let i = 0; i < colors.count; i++) {
    const close = Math.abs(colors.getX(i) - base.r) + Math.abs(colors.getY(i) - base.g) + Math.abs(colors.getZ(i) - base.b) < 1e-3
    if (close) out.push(i)
  }
  return out
}

const tint = new Color()

export function setVestment(figure: Figure, color: string): void {
  if (figure.vestment.length === 0) return
  const colors = figure.mesh.geometry.getAttribute('color')
  tint.set(color)
  for (const i of figure.vestment) colors.setXYZ(i, tint.r, tint.g, tint.b)
  colors.needsUpdate = true
}

export function buildFigure(style: ActorStyle, material: Material, hostMaterial: Material): Figure {
  const p = PALETTES[style]
  const robed = style !== 'faithful'
  const rest = {} as Record<B, Vector3>
  const bones = BONES.map((b) => {
    const bone = new Bone()
    bone.position.fromArray(OFFSET[b])
    const parent = PARENT[b]
    rest[b] = new Vector3(...OFFSET[b]).add(parent === null ? new Vector3() : rest[parent])
    return bone
  })
  BONES.forEach((b) => {
    const parent = PARENT[b]
    if (parent !== null) bones[parent].add(bones[b])
  })
  const parts: Part[] = [
    ...torsoParts(p, style),
    ...headParts(p, style),
    ...legParts(B.HipL, B.KneeL, B.FootL, p, isClergy(style)),
    ...legParts(B.HipR, B.KneeR, B.FootR, p, isClergy(style)),
    ...armParts(B.ShoulderL, B.ElbowL, B.HandL, 1, p, robed && isClergy(style)),
    ...armParts(B.ShoulderR, B.ElbowR, B.HandR, -1, p, robed && isClergy(style)),
    ...propParts(style),
  ]
  const mesh = new SkinnedMesh(skin(parts, rest), material)
  mesh.add(bones[B.Root])
  mesh.bind(new Skeleton(bones))
  mesh.frustumCulled = false
  bones[B.Root].rotation.order = 'YXZ'
  bones[B.Head].rotation.order = 'YXZ'
  let host: Mesh | null = null
  if (isClergy(style)) {
    host = new Mesh(paint(new CircleGeometry(0.036, 10), '#fffdf5', { rx: -Math.PI / 2 }), hostMaterial)
    host.position.set(0, -0.11, 0.02)
    bones[B.HandR].add(host)
  }
  return { mesh, bones, host, vestment: vestmentVertices(mesh.geometry, isClergy(style)) }
}

const inverse = new Quaternion()
const direction = new Vector3()

function poseLeg(hip: Bone, knee: Bone, foot: Bone, leg: LegPose): void {
  hip.rotation.x = -leg.hip
  knee.rotation.x = leg.knee
  foot.rotation.x = leg.hip - leg.knee + leg.foot
}

function poseArm(shoulder: Bone, elbow: Bone, arm: ArmPose): void {
  shoulder.quaternion.setFromUnitVectors(DOWN, direction.set(arm.upper.x, arm.upper.y, arm.upper.z))
  inverse.copy(shoulder.quaternion).invert()
  elbow.quaternion.setFromUnitVectors(DOWN, direction.set(arm.fore.x, arm.fore.y, arm.fore.z).applyQuaternion(inverse))
}

export function applyPose(figure: Figure, pose: BodyPose | null): void {
  figure.mesh.visible = pose !== null
  if (!pose) return
  const b = figure.bones
  b[B.Root].position.set(pose.x, pose.hipY, pose.z)
  b[B.Root].rotation.set(0, pose.yaw, pose.sway)
  poseLeg(b[B.HipL], b[B.KneeL], b[B.FootL], pose.left)
  poseLeg(b[B.HipR], b[B.KneeR], b[B.FootR], pose.right)
  b[B.Spine].rotation.set(pose.torsoPitch, 0, -pose.sway * 0.8)
  b[B.Head].rotation.set(pose.headPitch, pose.headYaw, 0)
  poseArm(b[B.ShoulderL], b[B.ElbowL], pose.leftArm)
  poseArm(b[B.ShoulderR], b[B.ElbowR], pose.rightArm)
}
