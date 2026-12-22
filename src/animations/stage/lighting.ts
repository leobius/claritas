import { BoxGeometry, DirectionalLight, Group, HemisphereLight, Mesh, Object3D, PlaneGeometry, ShadowMaterial, Vector3, type BufferGeometry } from 'three'
import { ALTAR, ALTAR_TOP, NAVE, PEW, PEW_ROWS, PLATFORM, SANCTUARY_END, SANCTUARY_HALF, STEP_FRONTS, STEP_RISE } from '../church/measures'

const SHADOW_SIZE = 1024
const SHADOW_REACH = 3.6
const SHADOW_COLOR = '#3b2412'
const SHADOW_OPACITY = 0.36
const LIFT = 0.016
const KEY_DIRECTION = new Vector3(3.4, 6.2, -2.2).normalize()
const KEY_DISTANCE = 9

function flat(x0: number, x1: number, z0: number, z1: number, y: number): BufferGeometry {
  return new PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, y + LIFT, (z0 + z1) / 2)
}

function catcherShapes(): BufferGeometry[] {
  const steps = STEP_FRONTS.map((front, i) => flat(-SANCTUARY_HALF, SANCTUARY_HALF, front, STEP_FRONTS[i + 1] ?? SANCTUARY_END, (i + 1) * STEP_RISE))
  const risers = STEP_FRONTS.map((front, i) => new BoxGeometry(SANCTUARY_HALF * 2, STEP_RISE, 0.001).translate(0, (i + 0.5) * STEP_RISE, front - LIFT))
  const seats = PEW_ROWS.slice(-4).flatMap((z) => [PEW.inner, -PEW.outer].map((x) => flat(x, x + PEW.outer - PEW.inner, z - 0.19, z + 0.2, 0.44)))
  return [
    flat(-NAVE.halfWidth, NAVE.halfWidth, NAVE.back, STEP_FRONTS[0], 0),
    ...steps,
    ...risers,
    ...seats,
    flat(-ALTAR.half, ALTAR.half, ALTAR.front, ALTAR.back, ALTAR_TOP - LIFT + 0.004),
  ]
}

export interface Lighting {
  readonly root: Group
  readonly follow: (x: number, z: number) => void
  readonly dispose: () => void
}

export function buildLighting(): Lighting {
  const root = new Group()
  const target = new Object3D()
  const key = new DirectionalLight('#ffe3bb', 2.35)
  key.castShadow = true
  key.shadow.mapSize.setScalar(SHADOW_SIZE)
  key.shadow.radius = 3.2
  key.shadow.bias = -0.0012
  key.shadow.normalBias = 0.018
  Object.assign(key.shadow.camera, { left: -SHADOW_REACH, right: SHADOW_REACH, top: SHADOW_REACH, bottom: -SHADOW_REACH, near: 2, far: 16 })
  key.target = target
  const bounce = new DirectionalLight('#cfdcff', 0.65)
  bounce.position.set(-4, 2.6, -2.5)
  const back = new DirectionalLight('#ffdca6', 0.55)
  back.position.set(-1, 3.5, 6)
  const catcher = new ShadowMaterial({ color: SHADOW_COLOR, opacity: SHADOW_OPACITY, depthWrite: false })
  const shadows = catcherShapes().map((shape) => {
    const mesh = new Mesh(shape, catcher)
    mesh.receiveShadow = true
    return mesh
  })
  root.add(new HemisphereLight('#fff7ea', '#b08a66', 1.75), key, target, bounce, back, ...shadows)
  return {
    root,
    follow(x, z) {
      target.position.set(x, PLATFORM / 2, z)
      key.position.copy(target.position).addScaledVector(KEY_DIRECTION, KEY_DISTANCE)
    },
    dispose: () => key.dispose(),
  }
}
