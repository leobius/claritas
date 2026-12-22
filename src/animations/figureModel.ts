import {
  BufferAttribute,
  BufferGeometry,
  CircleGeometry,
  Color,
  DoubleSide,
  LatheGeometry,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshMatcapMaterial,
  Quaternion,
  Skeleton,
  SkinnedMesh,
  Vector2,
  Vector3,
  type Bone,
  type Material,
  type Texture,
} from 'three'
import { FOREARM, UPPER_ARM, shoulderOf, type ArmPose, type BodyPose, type LegPose } from './body'
import type { ActorStyle } from './choreography'
import type { BodyStyle, FigureData, FigureSet } from './figures/figureFile'
import { joinedAmount, posedArms, type JoinedArm } from './joinedHands'
import { SERVER_LOOK, type Look } from './figures/looks'
import { B, LEG_SPREAD, clearBindPose, createBones, setBindPose } from './figures/skeleton'

const DOWN = new Vector3(0, -1, 0)
const GRIP = 0.065
const PARALLEL = 1e-6
const RIM = { color: 'vec3(1.0, 0.86, 0.62)', strength: '0.34', power: '3.2' } as const
const DEEPEST_SHADE = 0.34
const FULL_SHADE = 255
const HOST_COLOR = '#fdf6e4'
const HOST_RADIUS = 0.036
const CIBORIUM_PROFILE = [
  [0.001, -0.07],
  [0.045, -0.07],
  [0.044, -0.062],
  [0.016, -0.05],
  [0.011, -0.02],
  [0.019, -0.008],
  [0.011, 0.004],
  [0.014, 0.018],
  [0.05, 0.038],
  [0.063, 0.062],
  [0.065, 0.092],
  [0.061, 0.092],
  [0.056, 0.078],
] as const

export interface Figure {
  readonly mesh: SkinnedMesh
  readonly bones: readonly Bone[]
  readonly host: Mesh | null
  readonly shade: Uint8Array
  readonly vestment: readonly { readonly start: number; readonly count: number }[]
}

export interface FigureMaterials {
  readonly cloth: Material
  readonly gold: Material
  readonly host: Material
}

function withRim(material: MeshLambertMaterial): MeshLambertMaterial {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float edge = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), ${RIM.power});
      outgoingLight += edge * ${RIM.strength} * ${RIM.color} * (0.35 + diffuseColor.rgb);
      #include <opaque_fragment>`,
    )
  }
  return material
}

export function createFigureMaterials(gold: Texture | null = null): FigureMaterials {
  return {
    cloth: withRim(new MeshLambertMaterial({ vertexColors: true })),
    gold: new MeshMatcapMaterial({ ...(gold ? { matcap: gold } : {}), side: DoubleSide }),
    host: new MeshBasicMaterial({ color: HOST_COLOR, side: DoubleSide }),
  }
}

const tint = new Color()

function paintRange(colors: Float32Array, shade: Uint8Array, start: number, count: number, color: string): void {
  tint.set(color)
  for (let v = start; v < start + count; v++) {
    const light = DEEPEST_SHADE + (1 - DEEPEST_SHADE) * (shade[v] / FULL_SHADE)
    colors[v * 3] = tint.r * light
    colors[v * 3 + 1] = tint.g * light
    colors[v * 3 + 2] = tint.b * light
  }
}

function keptTriangles(data: FigureData, without: readonly string[]): Uint16Array {
  const hidden = data.ranges.filter((range) => without.includes(range.color))
  if (hidden.length === 0) return data.index
  const isHidden = (v: number) => hidden.some(({ start, count }) => v >= start && v < start + count)
  return data.index.filter((_, i) => !isHidden(data.index[i - (i % 3)]))
}

function geometryOf(data: FigureData, look: Look): BufferGeometry {
  const colors = new Float32Array(data.position.length)
  data.ranges.forEach(({ start, count, color }) => paintRange(colors, data.shade, start, count, look.colors?.[color] ?? color))
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(data.position, 3))
  geometry.setAttribute('normal', new BufferAttribute(data.normal, 3))
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  geometry.setAttribute('skinIndex', new BufferAttribute(data.skinIndex, 4))
  geometry.setAttribute('skinWeight', new BufferAttribute(data.skinWeight, 4, true))
  geometry.setIndex(new BufferAttribute(keptTriangles(data, look.without ?? []), 1))
  return geometry
}

export function setVestment(figure: Figure, color: string): void {
  if (figure.vestment.length === 0) return
  const colors = figure.mesh.geometry.getAttribute('color') as BufferAttribute
  figure.vestment.forEach(({ start, count }) => paintRange(colors.array as Float32Array, figure.shade, start, count, color))
  colors.needsUpdate = true
}

function hostMesh(material: Material): Mesh {
  const host = new Mesh(new CircleGeometry(HOST_RADIUS, 20), material)
  host.position.set(0.014, -0.11, 0.035)
  return host
}

function ciborium(materials: FigureMaterials): Mesh {
  const cup = new Mesh(new LatheGeometry(CIBORIUM_PROFILE.map(([x, y]) => new Vector2(x, y)), 20), materials.gold)
  const hosts = new Mesh(new CircleGeometry(0.057, 20).rotateX(-Math.PI / 2).translate(0, 0.08, 0), materials.host)
  cup.add(hosts)
  return cup
}

function bodyOf(style: ActorStyle | BodyStyle): BodyStyle {
  if (style === 'priest') return 'celebrant'
  return style === 'server' ? 'confessor' : style
}

export function buildFigure(style: ActorStyle | BodyStyle, figures: FigureSet, materials: FigureMaterials, look: Look = style === 'server' ? SERVER_LOOK : {}): Figure {
  const data = figures[bodyOf(style)]
  const bones = createBones()
  setBindPose(bones, LEG_SPREAD)
  const mesh = new SkinnedMesh(geometryOf(data, look), materials.cloth)
  mesh.add(bones[B.Root])
  mesh.bind(new Skeleton([...bones]))
  mesh.frustumCulled = false
  clearBindPose(bones)
  bones[B.Root].rotation.order = 'YXZ'
  bones[B.Head].rotation.order = 'YXZ'
  const presides = style === 'priest' || style === 'celebrant'
  const host = presides ? hostMesh(materials.host) : null
  if (host) bones[B.HandR].add(host)
  if (style === 'priest') bones[B.Prop].add(ciborium(materials))
  return { mesh, bones, host, shade: data.shade, vestment: data.ranges.filter((range) => range.recolor) }
}

const inverse = new Quaternion()
const parentTurn = new Quaternion()
const direction = new Vector3()
const palm = new Vector3()
const fingers = new Vector3()
const breadth = new Vector3()
const basis = new Matrix4()
const handTurn = new Quaternion()

function poseLeg(hip: Bone, knee: Bone, foot: Bone, leg: LegPose): void {
  hip.rotation.x = -leg.hip
  knee.rotation.x = leg.knee
  foot.rotation.x = leg.hip - leg.knee + leg.foot
}

function poseHand(hand: Bone, arm: JoinedArm, joined: number): void {
  if (joined <= 0) {
    hand.quaternion.identity()
    return
  }
  fingers.set(-arm.hand.x, -arm.hand.y, -arm.hand.z).normalize()
  palm.set(1, 0, 0).addScaledVector(fingers, -fingers.x)
  if (palm.lengthSq() < PARALLEL) palm.set(0, 0, 1)
  palm.normalize()
  breadth.crossVectors(palm, fingers)
  handTurn.setFromRotationMatrix(basis.makeBasis(palm, fingers, breadth)).premultiply(inverse.copy(parentTurn).invert())
  hand.quaternion.identity().slerp(handTurn, joined)
}

function poseArm(shoulder: Bone, elbow: Bone, hand: Bone, arm: JoinedArm, joined: number): void {
  shoulder.quaternion.setFromUnitVectors(DOWN, direction.set(arm.upper.x, arm.upper.y, arm.upper.z))
  inverse.copy(shoulder.quaternion).invert()
  elbow.quaternion.setFromUnitVectors(DOWN, direction.set(arm.fore.x, arm.fore.y, arm.fore.z).applyQuaternion(inverse))
  parentTurn.copy(shoulder.quaternion).multiply(elbow.quaternion)
  poseHand(hand, arm, joined)
}

function poseProp(prop: Bone, arm: ArmPose, torsoPitch: number): void {
  const shoulder = shoulderOf(1)
  const reach = FOREARM + GRIP
  prop.position.set(
    shoulder.x + arm.upper.x * UPPER_ARM + arm.fore.x * reach,
    shoulder.y + arm.upper.y * UPPER_ARM + arm.fore.y * reach,
    shoulder.z + arm.upper.z * UPPER_ARM + arm.fore.z * reach,
  )
  prop.rotation.x = -torsoPitch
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
  const joined = joinedAmount(pose.leftArm, pose.rightArm)
  const [left, right] = posedArms(pose.leftArm, pose.rightArm)
  poseArm(b[B.ShoulderL], b[B.ElbowL], b[B.HandL], left, joined)
  poseArm(b[B.ShoulderR], b[B.ElbowR], b[B.HandR], right, joined)
  poseProp(b[B.Prop], pose.leftArm, pose.torsoPitch)
}
