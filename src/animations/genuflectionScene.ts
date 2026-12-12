import {
  AmbientLight,
  BoxGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshLambertMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
  type BufferGeometry,
} from 'three'
import { poseAt } from './genuflectionPose'

const SEGMENT = 0.45
const MAX_PIXEL_RATIO = 1.5

export interface SceneHandle {
  readonly render: (kneel: number) => void
  readonly resize: (width: number, height: number) => void
  readonly dispose: () => void
}

function material(color: string): MeshLambertMaterial {
  return new MeshLambertMaterial({ color, flatShading: true })
}

function mesh(geometry: BufferGeometry, color: string, y = 0, z = 0): Mesh {
  const m = new Mesh(geometry, material(color))
  m.position.set(0, y, z)
  return m
}

function leg(x: number, color: string): { root: Group; knee: Group } {
  const root = new Group()
  root.position.x = x
  root.add(mesh(new BoxGeometry(0.13, SEGMENT, 0.14), color, -SEGMENT / 2))
  const knee = new Group()
  knee.position.y = -SEGMENT
  knee.add(mesh(new BoxGeometry(0.11, SEGMENT, 0.12), color, -SEGMENT / 2))
  knee.add(mesh(new BoxGeometry(0.12, 0.06, 0.22), '#2a1d14', -SEGMENT, 0.05))
  root.add(knee)
  return { root, knee }
}

function buildFigure() {
  const hips = new Group()
  const robe = '#6d5a48'
  const left = leg(0.1, robe)
  const right = leg(-0.1, robe)
  hips.add(left.root, right.root)
  hips.add(mesh(new BoxGeometry(0.38, 0.6, 0.22), robe, 0.32))
  const arms = [0.25, -0.25].map((x) => {
    const arm = mesh(new BoxGeometry(0.09, 0.55, 0.1), robe, 0.32)
    arm.position.x = x
    return arm
  })
  hips.add(...arms)
  const head = new Group()
  head.position.y = 0.68
  head.add(mesh(new IcosahedronGeometry(0.13, 0), '#d8b48c', 0.1))
  hips.add(head)
  return { hips, left, right, head }
}

function buildSanctuary(scene: Scene): void {
  const floor = mesh(new CylinderGeometry(2.6, 2.6, 0.04, 8), '#3a2a20', -0.02)
  const altar = mesh(new BoxGeometry(1.2, 0.9, 0.5), '#e9dfc7', 0.45, 1.7)
  const tabernacle = mesh(new BoxGeometry(0.34, 0.36, 0.3), '#c9a95f', 1.08, 1.75)
  const lamp = new Mesh(new IcosahedronGeometry(0.06, 0), new MeshLambertMaterial({ color: '#c0302a', emissive: '#7a140f' }))
  lamp.position.set(0.75, 1.25, 1.5)
  scene.add(floor, altar, tabernacle, lamp)
}

export function createGenuflectionScene(canvas: HTMLCanvasElement): SceneHandle {
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO))
  const scene = new Scene()
  scene.background = new Color('#1a110b')
  scene.add(new AmbientLight('#ffe2b8', 1.1))
  const candle = new DirectionalLight('#ffd39a', 2.2)
  candle.position.set(2, 3, 2)
  scene.add(candle)
  buildSanctuary(scene)
  const figure = buildFigure()
  scene.add(figure.hips)
  const camera = new PerspectiveCamera(38, 1, 0.1, 20)
  camera.position.set(4.2, 1.9, -0.9)
  camera.lookAt(0, 0.75, 0.7)

  return {
    render(kneel) {
      const pose = poseAt(kneel)
      figure.hips.position.y = pose.hipY
      figure.left.root.rotation.x = pose.leftThigh
      figure.left.knee.rotation.x = pose.leftKnee
      figure.right.root.rotation.x = pose.rightThigh
      figure.right.knee.rotation.x = pose.rightKnee
      figure.head.rotation.x = pose.headTilt
      renderer.render(scene, camera)
    },
    resize(width, height) {
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    },
    dispose() {
      scene.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose()
          ;(object.material as MeshLambertMaterial).dispose()
        }
      })
      renderer.dispose()
    },
  }
}
