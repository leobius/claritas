import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  ConeGeometry,
  DoubleSide,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Quaternion,
  Vector3,
  type Texture,
} from 'three'
import { BAYS, SUN_FROM } from '../church/measures'

const BEAM_COLORS = ['#ffe1a8', '#ffd9b0', '#ffe9bd', '#ffd7a1', '#ffe4b4'] as const
const BEAM_OPACITY = 0.17
const BEAM_LENGTH = 6.2
const WINDOW = { x: 4.3, y: 2.6, height: 2.5 } as const
const BEAM_SHEETS = [-0.3, 0, 0.3] as const
const DUST = 150
const DUST_BOX = { x: 6, y: 3.4, z: 11, fromX: -2.6, fromY: 0.3, fromZ: -7.5 } as const

export interface Atmosphere {
  readonly root: Group
  readonly update: (seconds: number, facing: Quaternion) => void
}

function beamGeometry(offset: number, z: number): BufferGeometry {
  const sun = new Vector3(-SUN_FROM.x, -SUN_FROM.y, -SUN_FROM.z).normalize()
  const top = new Vector3(WINDOW.x, WINDOW.y + WINDOW.height / 2, z + offset)
  const low = new Vector3(WINDOW.x, WINDOW.y - WINDOW.height / 2, z + offset)
  const corners = [top, low, top.clone().addScaledVector(sun, BEAM_LENGTH), low.clone().addScaledVector(sun, BEAM_LENGTH)]
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(Float32Array.from(corners.flatMap((c) => c.toArray())), 3))
  geometry.setAttribute('uv', new BufferAttribute(new Float32Array([0, 1, 1, 1, 0, 0, 1, 0]), 2))
  geometry.setIndex([0, 1, 2, 2, 1, 3])
  return geometry
}

function beams(texture: Texture): Mesh[] {
  return BAYS.flatMap((z, i) => {
    const material = new MeshBasicMaterial({ map: texture, color: BEAM_COLORS[i], transparent: true, opacity: BEAM_OPACITY, blending: AdditiveBlending, depthWrite: false, side: DoubleSide })
    return BEAM_SHEETS.map((offset) => {
      const mesh = new Mesh(beamGeometry(offset, z), material)
      mesh.renderOrder = 3
      return mesh
    })
  })
}

const fraction = (value: number) => value - Math.floor(value)
const seeded = (i: number, salt: number) => fraction(Math.sin(i * 127.1 + salt * 311.7) * 43758.5453)

function dustPosition(i: number, t: number, out: Float32Array): void {
  const drift = t * (0.006 + 0.008 * seeded(i, 4))
  const x = fraction(seeded(i, 1) + 0.3 * drift + 0.012 * Math.sin(t * 0.31 + i))
  const y = fraction(seeded(i, 2) - drift + 0.01 * Math.sin(t * 0.23 + i * 1.7))
  const z = fraction(seeded(i, 3) + 0.012 * Math.sin(t * 0.17 + i * 2.3))
  out[i * 3] = DUST_BOX.fromX + x * DUST_BOX.x
  out[i * 3 + 1] = DUST_BOX.fromY + y * DUST_BOX.y
  out[i * 3 + 2] = DUST_BOX.fromZ + z * DUST_BOX.z
}

function dust(texture: Texture): Points<BufferGeometry, PointsMaterial> {
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(DUST * 3), 3))
  const material = new PointsMaterial({ map: texture, color: '#fff0cf', size: 0.028, transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false })
  const points = new Points(geometry, material)
  points.frustumCulled = false
  points.renderOrder = 4
  return points
}

function flamePoints(values: readonly number[]): readonly Vector3[] {
  return Array.from({ length: values.length / 3 }, (_, i) => new Vector3(values[i * 3], values[i * 3 + 1], values[i * 3 + 2]))
}

export function buildAtmosphere(flameValues: readonly number[], lamp: readonly [number, number, number], beam: Texture, glow: Texture): Atmosphere {
  const root = new Group()
  const candles = flamePoints(flameValues)
  const lampPoint = new Vector3(lamp[0], lamp[1] + 0.05, lamp[2])
  const flames = new InstancedMesh(new ConeGeometry(0.011, 0.05, 6).translate(0, 0.022, 0), new MeshBasicMaterial({ color: '#fff0c0' }), candles.length)
  const haloMaterial = (color: string, opacity: number) => new MeshBasicMaterial({ map: glow, color, opacity, transparent: true, blending: AdditiveBlending, depthWrite: false })
  const halos = new InstancedMesh(new PlaneGeometry(0.34, 0.34), haloMaterial('#ffb45a', 0.62), candles.length)
  const lampHalo = new Mesh(new PlaneGeometry(0.7, 0.7), haloMaterial('#ff4a33', 0.75))
  const lampCore = new Mesh(new PlaneGeometry(0.13, 0.13), haloMaterial('#ffd0a8', 1))
  lampHalo.position.copy(lampPoint)
  lampCore.position.copy(lampPoint)
  const motes = dust(glow)
  ;[halos, lampHalo, lampCore].forEach((mesh) => (mesh.renderOrder = 5))
  flames.frustumCulled = false
  halos.frustumCulled = false
  root.add(...beams(beam), flames, halos, lampHalo, lampCore, motes)

  const matrix = new Matrix4()
  const upright = new Quaternion()
  const scale = new Vector3()
  const place = new Vector3()
  return {
    root,
    update(seconds, facing) {
      candles.forEach((point, i) => {
        const flicker = 1 + 0.12 * Math.sin(seconds * 8.3 + i * 1.7) + 0.06 * Math.sin(seconds * 21.7 + i * 2.9)
        flames.setMatrixAt(i, matrix.compose(point, upright, scale.set(1, flicker, 1)))
        halos.setMatrixAt(i, matrix.compose(place.copy(point).setY(point.y + 0.022), facing, scale.setScalar(0.92 + 0.1 * flicker)))
      })
      flames.instanceMatrix.needsUpdate = true
      halos.instanceMatrix.needsUpdate = true
      const pulse = 1 + 0.06 * Math.sin(seconds * 3.1) + 0.03 * Math.sin(seconds * 9.7)
      lampHalo.scale.setScalar(pulse)
      lampHalo.quaternion.copy(facing)
      lampCore.quaternion.copy(facing)
      const positions = motes.geometry.getAttribute('position') as BufferAttribute
      for (let i = 0; i < DUST; i++) dustPosition(i, seconds, positions.array as Float32Array)
      positions.needsUpdate = true
    },
  }
}
