import { Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Vector3, type Quaternion, type Texture } from 'three'
import type { Glow, Shot } from '../choreography'

const NEAR = 0.12
const FAR = 26
const FADE_DEPTH = 0.2
const FADE_MARGIN = 1.6
const PORTRAIT_LIFT = 0.1
const NARROWEST = 0.72
const GLOW_COLOR = '#ffc65c'
const GLOW_BEHIND = 0.16

export interface Viewfinder {
  readonly camera: PerspectiveCamera
  readonly glow: Mesh
  readonly facing: Quaternion
  readonly aim: (shot: Shot) => void
  readonly resize: (aspect: number) => void
  readonly shine: (glow: Glow | undefined) => void
  readonly cover: (fade: number) => void
}

function verticalFov(fov: number, aspect: number): number {
  if (aspect >= 1) return fov
  const half = Math.tan((fov * Math.PI) / 360)
  return (360 / Math.PI) * Math.atan(half / Math.max(aspect, NARROWEST))
}

function overlay(material: MeshBasicMaterial, order: number): Mesh<PlaneGeometry, MeshBasicMaterial> {
  const mesh = new Mesh(new PlaneGeometry(1, 1), material)
  mesh.renderOrder = order
  return mesh
}

export function buildViewfinder(glowMap: Texture, haze: string): Viewfinder {
  const camera = new PerspectiveCamera(50, 4 / 3, NEAR, FAR)
  const glow = overlay(new MeshBasicMaterial({ map: glowMap, color: GLOW_COLOR, transparent: true, depthWrite: false }), 2)
  const fade = overlay(new MeshBasicMaterial({ color: haze, transparent: true, depthTest: false, depthWrite: false }), 10)
  fade.position.z = -FADE_DEPTH
  camera.add(fade)
  const away = new Vector3()
  let shotFov = 0

  const frame = () => {
    camera.fov = verticalFov(shotFov, camera.aspect)
    camera.setViewOffset(camera.aspect, 1, 0, camera.aspect < 1 ? PORTRAIT_LIFT : 0, camera.aspect, 1)
    const height = 2 * FADE_DEPTH * Math.tan((camera.fov * Math.PI) / 360) * FADE_MARGIN
    fade.scale.set(height * camera.aspect, height, 1)
  }

  return {
    camera,
    glow,
    facing: camera.quaternion,
    aim({ position, target, fov }) {
      camera.position.set(position.x, position.y, position.z)
      camera.lookAt(target.x, target.y, target.z)
      if (fov === shotFov) return
      shotFov = fov
      frame()
    },
    resize(aspect) {
      camera.aspect = aspect
      if (shotFov > 0) frame()
    },
    shine(light) {
      glow.visible = (light?.amount ?? 0) > 0.01
      if (!light) return
      camera.getWorldDirection(away)
      glow.position.set(light.at.x, light.at.y, light.at.z).addScaledVector(away, GLOW_BEHIND)
      glow.quaternion.copy(camera.quaternion)
      glow.scale.setScalar(0.5 + 0.9 * light.amount)
      glow.material.opacity = 0.85 * light.amount
    },
    cover(amount) {
      fade.visible = amount > 0.001
      fade.material.opacity = amount
    },
  }
}
