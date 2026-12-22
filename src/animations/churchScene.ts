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
import { buildConfessional } from './confessionalModel'
import type { Choreography } from './choreography'
import { applyPose, buildFigure, createFigureMaterials, setVestment } from './figureModel'
import type { FigureSet } from './figures/figureFile'
import { merge, paint, radial } from './geometryKit'
import { LAMP_POSITION } from './sanctuaryModel'

const MAX_PIXEL_RATIO = 1.5
const HAZE = '#f4ecdf'
// Plano próximo mais afastado dá mais precisão de profundidade no celular (buffer de
// 16 bits em muitos aparelhos) e evita que superfícies vizinhas pisquem.
const NEAR = 0.12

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

function shadowBlobs(count: number): InstancedMesh {
  const geometry = new CircleGeometry(0.42, 12)
  const position = geometry.getAttribute('position')
  const colors = new Float32Array(position.count * 4)
  for (let i = 0; i < position.count; i++) {
    const r = Math.hypot(position.getX(i), position.getY(i)) / 0.42
    colors.set([0.35, 0.27, 0.18, 0.32 * (1 - r) ** 1.4], i * 4)
  }
  geometry.setAttribute('color', new BufferAttribute(colors, 4))
  geometry.rotateX(-Math.PI / 2)
  return new InstancedMesh(geometry, new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }), count)
}

export function createChurchScene(canvas: HTMLCanvasElement, choreography: Choreography, bodies: FigureSet): SceneHandle {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' })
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
  if (choreography.props?.includes('confessional')) scene.add(new Mesh(merge(buildConfessional()), solidMaterial))
  scene.add(new Mesh(merge(church.glow), new MeshBasicMaterial({ vertexColors: true })))
  const shafts = new Mesh(merge(church.light), additive())
  shafts.renderOrder = 1
  scene.add(shafts)

  const { flames, halos } = flameMeshes(church.flames)
  scene.add(flames, halos)

  const figureMaterials = createFigureMaterials()
  const figures = choreography.cast.map((style) => buildFigure(style, bodies, figureMaterials))
  figures.forEach((f) => scene.add(f.mesh))
  const blobs = shadowBlobs(figures.length)
  scene.add(blobs)

  const camera = new PerspectiveCamera(50, 4 / 3, NEAR, 40)
  const fade = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ color: HAZE, transparent: true, depthTest: false, depthWrite: false, fog: false }))
  fade.position.z = -0.2
  fade.renderOrder = 10
  camera.add(fade)
  scene.add(camera)

  const fitFade = () => {
    const h = 2 * 0.2 * Math.tan((camera.fov * Math.PI) / 360) * 1.2
    fade.scale.set(h * camera.aspect, h, 1)
  }
  const dummy = new Object3D()
  const look = new Vector3()
  const haloSpin = new Quaternion()
  const matrix = new Matrix4()
  let vestment: string | undefined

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
      const frame = choreography.frame(seconds)
      figures.forEach((figure, i) => {
        const pose = frame.actors[i] ?? null
        applyPose(figure, pose)
        if (figure.host) figure.host.visible = frame.hostVisible ?? false
        dummy.position.set(pose?.x ?? 0, pose ? 0.035 : -10, pose?.z ?? 0)
        dummy.rotation.set(0, pose?.yaw ?? 0, 0)
        dummy.scale.set(0.8, 1, 1.25)
        dummy.updateMatrix()
        blobs.setMatrixAt(i, dummy.matrix)
      })
      blobs.instanceMatrix.needsUpdate = true
      if (frame.vestment && frame.vestment !== vestment) {
        vestment = frame.vestment
        figures.forEach((figure) => setVestment(figure, frame.vestment!))
      }
      const { position, target, fov } = frame.shot
      camera.position.set(position.x, position.y, position.z)
      camera.lookAt(look.set(target.x, target.y, target.z))
      if (camera.fov !== fov) {
        camera.fov = fov
        camera.updateProjectionMatrix()
        fitFade()
      }
      haloSpin.copy(camera.quaternion)
      animateFlames(seconds)
      fade.visible = frame.fade > 0.001
      ;(fade.material as MeshBasicMaterial).opacity = frame.fade
      renderer.render(scene, camera)
    },
    resize(width, height) {
      if (width === 0 || height === 0) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      fitFade()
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
      Object.values(figureMaterials).forEach((material: Material) => materials.add(material))
      materials.forEach((m) => m.dispose())
      figures.forEach((f) => f.mesh.skeleton.dispose())
      renderer.dispose()
    },
  }
}
