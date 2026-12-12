import {
  AdditiveBlending,
  BufferAttribute,
  CircleGeometry,
  Color,
  ConeGeometry,
  DirectionalLight,
  DoubleSide,
  Fog,
  HemisphereLight,
  InstancedMesh,
  Material,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  Quaternion,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { buildChurch } from './churchModel'
import { applyPose, buildFigure } from './figureModel'
import { merge, paint, radial } from './geometryKit'
import { fadeAt, poseAt } from './genuflectionPose'
import { LAMP_POSITION } from './sanctuaryModel'

const MAX_PIXEL_RATIO = 1.5
const HAZE = '#f4ecdf'
const CAMERA_BASE = new Vector3(-2.5, 1.75, -3.0)
const LOOK_BASE = new Vector3(0.35, 1.22, 1.4)

export interface SceneHandle {
  readonly render: (seconds: number) => void
  readonly resize: (width: number, height: number) => void
  readonly dispose: () => void
}

function additive(): MeshBasicMaterial {
  return new MeshBasicMaterial({ vertexColors: true, transparent: true, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, fog: false })
}

function flameMeshes(points: readonly Vector3[]) {
  const flameGeometry = new ConeGeometry(0.02, 0.075, 5).translate(0, 0.0375, 0)
  const flames = new InstancedMesh(flameGeometry, new MeshBasicMaterial({ color: '#ffd889', fog: false }), points.length)
  const haloGeometry = paint(new CircleGeometry(0.09, 10), '#ffb85c', {}, radial)
  const halos = new InstancedMesh(haloGeometry, additive(), points.length + 1)
  halos.renderOrder = 2
  return { flames, halos }
}

function shadowBlob(): Mesh {
  const geometry = new CircleGeometry(0.42, 12)
  const position = geometry.getAttribute('position')
  const colors = new Float32Array(position.count * 4)
  for (let i = 0; i < position.count; i++) {
    const r = Math.hypot(position.getX(i), position.getY(i)) / 0.42
    colors.set([0.35, 0.27, 0.18, 0.32 * (1 - r) ** 1.4], i * 4)
  }
  geometry.setAttribute('color', new BufferAttribute(colors, 4))
  const blob = new Mesh(geometry, new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }))
  blob.rotation.x = -Math.PI / 2
  blob.scale.set(0.8, 1.25, 1)
  blob.position.y = 0.016
  return blob
}

export function createGenuflectionScene(canvas: HTMLCanvasElement): SceneHandle {
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO))
  const scene = new Scene()
  scene.background = new Color(HAZE)
  scene.fog = new Fog(HAZE, 8, 21)
  scene.add(new HemisphereLight('#fffaf0', '#cdb898', 2.4))
  const sun = new DirectionalLight('#fff0d4', 1.7)
  sun.position.set(5, 6, -1.5)
  scene.add(sun)

  const solidMaterial = new MeshLambertMaterial({ vertexColors: true, flatShading: true })
  const church = buildChurch()
  scene.add(new Mesh(merge(church.solid), solidMaterial))
  scene.add(new Mesh(merge(church.glow), new MeshBasicMaterial({ vertexColors: true })))
  const shafts = new Mesh(merge(church.light), additive())
  shafts.renderOrder = 1
  scene.add(shafts)

  const { flames, halos } = flameMeshes(church.flames)
  scene.add(flames, halos)

  const figure = buildFigure(solidMaterial)
  const blob = shadowBlob()
  scene.add(figure.root, blob)

  const camera = new PerspectiveCamera(50, 4 / 3, 0.1, 40)
  const fade = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ color: HAZE, transparent: true, depthTest: false, depthWrite: false, fog: false }))
  fade.position.z = -0.2
  fade.renderOrder = 10
  camera.add(fade)
  scene.add(camera)

  const dummy = new Object3D()
  const look = new Vector3()
  const haloSpin = new Quaternion()
  const matrix = new Matrix4()

  const animateFlames = (t: number) => {
    church.flames.forEach((p, i) => {
      const flicker = 1 + 0.16 * Math.sin(t * 9.1 + i * 1.7) + 0.08 * Math.sin(t * 23.3 + i * 2.9)
      dummy.position.copy(p)
      dummy.rotation.set(0, 0, 0.08 * Math.sin(t * 5.3 + i))
      dummy.scale.set(1 / Math.sqrt(flicker), flicker, 1 / Math.sqrt(flicker))
      dummy.updateMatrix()
      flames.setMatrixAt(i, dummy.matrix)
      matrix.compose(p.clone().setY(p.y + 0.04), haloSpin, new Vector3(1, 1, 1).multiplyScalar(0.9 + 0.12 * flicker))
      halos.setMatrixAt(i, matrix)
    })
    const lampGlow = 1.9 + 0.12 * Math.sin(t * 3.7) + 0.06 * Math.sin(t * 11.3)
    matrix.compose(LAMP_POSITION, haloSpin, new Vector3(lampGlow, lampGlow, lampGlow))
    halos.setMatrixAt(church.flames.length, matrix)
    flames.instanceMatrix.needsUpdate = true
    halos.instanceMatrix.needsUpdate = true
  }

  return {
    render(seconds) {
      const pose = poseAt(seconds)
      applyPose(figure, pose)
      blob.position.z = pose.rootZ + 0.08
      camera.position.set(
        CAMERA_BASE.x + 0.35 * Math.sin(seconds * 0.19),
        CAMERA_BASE.y + 0.06 * Math.sin(seconds * 0.13),
        CAMERA_BASE.z + 0.2 * Math.sin(seconds * 0.11) + 0.25 * pose.rootZ,
      )
      look.set(LOOK_BASE.x, LOOK_BASE.y, LOOK_BASE.z + 0.35 * pose.rootZ)
      camera.lookAt(look)
      haloSpin.copy(camera.quaternion)
      animateFlames(seconds)
      const fadeAmount = fadeAt(seconds)
      fade.visible = fadeAmount > 0.001
      ;(fade.material as MeshBasicMaterial).opacity = fadeAmount
      renderer.render(scene, camera)
    },
    resize(width, height) {
      if (width === 0 || height === 0) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      const h = 2 * 0.2 * Math.tan((camera.fov * Math.PI) / 360) * 1.2
      fade.scale.set(h * camera.aspect, h, 1)
    },
    dispose() {
      const materials = new Set<Material>()
      scene.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose()
          materials.add(object.material as Material)
        }
        if (object instanceof InstancedMesh) object.dispose()
      })
      materials.forEach((m) => m.dispose())
      renderer.dispose()
    },
  }
}
