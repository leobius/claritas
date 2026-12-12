import { BoxGeometry, CylinderGeometry, Group, IcosahedronGeometry, Mesh, Quaternion, Vector3, type BufferGeometry, type Material } from 'three'
import { merge, paint, type Place } from './geometryKit'
import { SHIN, THIGH, type LegPose, type Pose } from './genuflectionPose'

const SWEATER = '#3f5476'
const TROUSERS = '#3b3a40'
const SHOES = '#3a281c'
const SKIN = '#d9a982'
const HAIR = '#3b2a1d'
const SHIRT = '#f4f1ea'

const HIP_SPREAD = 0.092
const SPINE_BASE = 0.06
const SHOULDER = new Vector3(0.195, 0.41, 0)
const UPPER_ARM = 0.28
const FOREARM = 0.25
const HANDS = new Vector3(0, 0.27, 0.235)
const DOWN = new Vector3(0, -1, 0)

interface LegRig {
  readonly hip: Group
  readonly knee: Group
  readonly foot: Group
}

export interface Figure {
  readonly root: Group
  readonly spine: Group
  readonly head: Group
  readonly left: LegRig
  readonly right: LegRig
}

function cylinder(top: number, bottom: number, length: number, sides: number, color: string, place: Place): BufferGeometry {
  return paint(new CylinderGeometry(top, bottom, length, sides), color, place)
}

function leg(x: number, material: Material): LegRig {
  const hip = new Group()
  hip.position.x = x
  hip.add(new Mesh(cylinder(0.076, 0.058, THIGH + 0.04, 7, TROUSERS, { y: -THIGH / 2 + 0.02 }), material))
  const knee = new Group()
  knee.position.y = -THIGH
  knee.add(new Mesh(merge([cylinder(0.057, 0.046, SHIN, 6, TROUSERS, { y: -SHIN / 2 }), cylinder(0.058, 0.058, 0.06, 6, TROUSERS, { y: 0 })]), material))
  const foot = new Group()
  foot.position.y = -SHIN
  const shoe = merge([
    paint(new BoxGeometry(0.095, 0.06, 0.25), SHOES, { y: -0.04, z: 0.055 }),
    paint(new BoxGeometry(0.085, 0.04, 0.09), SHOES, { y: -0.005, z: 0.12, rx: 0.35 }),
    cylinder(0.046, 0.05, 0.05, 6, TROUSERS, { y: 0.02 }),
  ])
  foot.add(new Mesh(shoe, material))
  knee.add(foot)
  hip.add(knee)
  return { hip, knee, foot }
}

function torso(): BufferGeometry {
  return merge([
    cylinder(0.175, 0.145, 0.42, 7, SWEATER, { y: 0.21, sz: 0.62 }),
    paint(new BoxGeometry(0.4, 0.09, 0.17), SWEATER, { y: 0.39 }),
    cylinder(0.062, 0.075, 0.05, 7, SHIRT, { y: 0.44 }),
    cylinder(0.046, 0.05, 0.1, 6, SKIN, { y: 0.49 }),
  ])
}

function headGeometry(): BufferGeometry {
  return merge([
    paint(new IcosahedronGeometry(0.105, 1), SKIN, { y: 0.11, sx: 0.86, sy: 1.08, sz: 0.98 }),
    paint(new IcosahedronGeometry(0.108, 1), HAIR, { y: 0.145, z: -0.022, sx: 0.9, sy: 0.88, sz: 0.97 }),
    paint(new BoxGeometry(0.03, 0.045, 0.04), SKIN, { y: 0.1, z: 0.098, rx: 0.3 }),
    paint(new BoxGeometry(0.03, 0.05, 0.03), SKIN, { x: 0.09, y: 0.11 }),
    paint(new BoxGeometry(0.03, 0.05, 0.03), SKIN, { x: -0.09, y: 0.11 }),
  ])
}

function arm(side: number, material: Material): Group {
  const shoulderPos = SHOULDER.clone().setX(side * SHOULDER.x)
  const upperDir = new Vector3(side * 0.06, -1, 0.26).normalize()
  const elbowPos = shoulderPos.clone().addScaledVector(upperDir, UPPER_ARM)
  const wrist = HANDS.clone().setX(side * 0.03)
  const foreDir = wrist.sub(elbowPos).normalize()
  const shoulder = new Group()
  shoulder.position.copy(shoulderPos)
  shoulder.quaternion.setFromUnitVectors(DOWN, upperDir)
  shoulder.add(new Mesh(merge([cylinder(0.052, 0.044, UPPER_ARM, 6, SWEATER, { y: -UPPER_ARM / 2 }), paint(new IcosahedronGeometry(0.058, 0), SWEATER, {})]), material))
  const elbow = new Group()
  elbow.position.y = -UPPER_ARM
  elbow.quaternion.setFromUnitVectors(DOWN, foreDir.applyQuaternion(new Quaternion().copy(shoulder.quaternion).invert()))
  elbow.add(new Mesh(merge([cylinder(0.044, 0.036, FOREARM, 6, SWEATER, { y: -FOREARM / 2 }), cylinder(0.046, 0.046, 0.05, 6, SWEATER, { y: 0 })]), material))
  shoulder.add(elbow)
  return shoulder
}

function hands(): BufferGeometry {
  return merge([
    paint(new BoxGeometry(0.03, 0.15, 0.07), SKIN, { x: 0.016, y: HANDS.y + 0.06, z: HANDS.z + 0.01, rx: 0.5 }),
    paint(new BoxGeometry(0.03, 0.15, 0.07), SKIN, { x: -0.016, y: HANDS.y + 0.06, z: HANDS.z + 0.01, rx: 0.5 }),
  ])
}

export function buildFigure(material: Material): Figure {
  const root = new Group()
  root.add(new Mesh(merge([paint(new BoxGeometry(0.3, 0.2, 0.19), TROUSERS, { y: 0.02 }), paint(new BoxGeometry(0.31, 0.04, 0.2), '#2a2420', { y: 0.11 })]), material))
  const left = leg(HIP_SPREAD, material)
  const right = leg(-HIP_SPREAD, material)
  root.add(left.hip, right.hip)
  const spine = new Group()
  spine.position.y = SPINE_BASE
  spine.add(new Mesh(torso(), material), arm(1, material), arm(-1, material), new Mesh(hands(), material))
  const head = new Group()
  head.position.y = 0.52
  head.add(new Mesh(headGeometry(), material))
  spine.add(head)
  root.add(spine)
  return { root, spine, head, left, right }
}

function poseLeg(rig: LegRig, leg: LegPose): void {
  rig.hip.rotation.x = -leg.hip
  rig.knee.rotation.x = leg.knee
  rig.foot.rotation.x = leg.hip - leg.knee + leg.foot
}

export function applyPose(figure: Figure, pose: Pose): void {
  figure.root.position.set(0, pose.hipY, pose.rootZ)
  poseLeg(figure.left, pose.left)
  poseLeg(figure.right, pose.right)
  figure.spine.rotation.x = pose.torsoPitch
  figure.head.rotation.x = pose.headPitch
}
