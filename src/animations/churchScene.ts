import { Color, InstancedMesh, Material, Mesh, PCFShadowMap, Scene, WebGLRenderer, type Texture } from 'three'
import type { Choreography } from './choreography'
import { buildChurchView } from './church/churchView'
import { disposeChurch, type Church } from './church/library'
import { createFigureMaterials } from './figureModel'
import type { FigureSet } from './figures/figureFile'
import { buildAtmosphere } from './stage/atmosphere'
import { buildCast } from './stage/cast'
import { buildItems } from './stage/items'
import { buildLighting } from './stage/lighting'
import { createPace } from './stage/pace'
import { beamTexture, contactTexture, glowTexture } from './stage/textures'
import { buildTrail } from './stage/trail'
import { buildViewfinder } from './stage/viewfinder'

const MAX_PIXEL_RATIO = 2
const HAZE = '#f6eddd'

export interface SceneHandle {
  readonly render: (seconds: number) => void
  readonly resize: (width: number, height: number) => void
  readonly dispose: () => void
}

function createRenderer(canvas: HTMLCanvasElement, ratio: number): WebGLRenderer {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(ratio)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  return renderer
}

function disposeScene(scene: Scene, extra: Iterable<Material>, textures: readonly Texture[]): void {
  const used = new Set<Material>(extra)
  scene.traverse((object) => {
    if (!('geometry' in object)) return
    const mesh = object as Mesh
    mesh.geometry.dispose()
    ;[mesh.material].flat().forEach((material) => used.add(material))
    if (object instanceof InstancedMesh) object.dispose()
  })
  used.forEach((material) => material.dispose())
  textures.forEach((texture) => texture.dispose())
}

export function createChurchScene(canvas: HTMLCanvasElement, choreography: Choreography, bodies: FigureSet, church: Church, dayVestment: string): SceneHandle {
  const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO)
  const renderer = createRenderer(canvas, ratio)
  const pace = createPace(ratio)
  const textures = { beam: beamTexture(), glow: glowTexture(), contact: contactTexture() }
  const materials = createFigureMaterials(church.textures.gold)
  const view = buildChurchView(church.data, church.textures, choreography.props?.includes('confessional') ?? false)
  const lighting = buildLighting()
  const atmosphere = buildAtmosphere(church.data.flames, church.data.lamp, textures.beam, textures.glow)
  const items = buildItems(materials.gold)
  const trail = buildTrail(textures.glow)
  const cast = buildCast(choreography, bodies, materials, textures.contact)
  const finder = buildViewfinder(textures.glow, HAZE)
  const scene = new Scene()
  scene.background = new Color(HAZE)
  scene.add(view.root, lighting.root, atmosphere.root, items.root, ...trail.meshes, ...cast.meshes, finder.glow, finder.camera)
  let worn: string | undefined

  const dress = (vestment: string, stole = vestment) => {
    if (stole === worn) return
    worn = stole
    cast.dress(stole)
    view.tint(vestment)
  }

  return {
    render(seconds) {
      const sharper = pace.tick(performance.now())
      if (sharper !== null) renderer.setPixelRatio(sharper)
      const frame = choreography.frame(seconds)
      finder.aim(frame.shot)
      dress(frame.vestment ?? dayVestment, frame.stole)
      cast.pose(frame)
      cast.hold(items, frame.items ?? [])
      lighting.follow(frame.shot.target.x, frame.shot.target.z)
      trail.update(frame.trail, finder.facing)
      finder.shine(frame.glow)
      atmosphere.update(seconds, finder.facing)
      finder.cover(frame.fade)
      renderer.render(scene, finder.camera)
    },
    resize(width, height) {
      if (width === 0 || height === 0) return
      renderer.setSize(width, height, false)
      finder.resize(width / height)
    },
    dispose() {
      disposeScene(scene, Object.values(materials), Object.values(textures))
      cast.dispose()
      lighting.dispose()
      disposeChurch(church)
      renderer.dispose()
      if (!canvas.isConnected) renderer.forceContextLoss()
    },
  }
}
