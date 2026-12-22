import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshMatcapMaterial,
  type Material,
  type Texture,
} from 'three'
import type { ChurchData, ChurchGroup } from './churchFile'
import type { ChurchTextures } from './library'

const DEFAULT_CLOTH = '#4f7a3a'
const GLASS_GLOW = 1.12

export interface ChurchView {
  readonly root: Group
  readonly tint: (color: string) => void
}

function geometryOf(group: ChurchGroup): BufferGeometry {
  const geometry = new BufferGeometry()
  Object.entries(group.attributes).forEach(([name, { data, size }]) => geometry.setAttribute(name, new BufferAttribute(data, size, true)))
  geometry.setIndex(new BufferAttribute(group.index, 1))
  return geometry
}

function litMaterial(group: ChurchGroup, data: ChurchData, textures: ChurchTextures): MeshBasicMaterial {
  const map = group.map ? textures.maps[group.map] : undefined
  const lightMap: Texture | undefined = group.light ? textures.lights[group.light] : undefined
  return new MeshBasicMaterial({
    vertexColors: true,
    ...(map ? { map } : {}),
    ...(lightMap ? { lightMap, lightMapIntensity: Math.PI * data.lightScale } : {}),
  })
}

function materialOf(group: ChurchGroup, data: ChurchData, textures: ChurchTextures): Material {
  if (group.name === 'ouro') return new MeshMatcapMaterial({ matcap: textures.gold, vertexColors: true, color: new Color().setScalar(data.lightScale * 1.05) })
  if (group.name === 'detalhes') return new MeshBasicMaterial({ vertexColors: true, color: new Color().setScalar(data.lightScale), side: DoubleSide })
  if (group.name === 'vitrais') return new MeshBasicMaterial({ map: textures.maps.glass, color: new Color().setScalar(GLASS_GLOW), side: DoubleSide })
  return litMaterial(group, data, textures)
}

export function buildChurchView(data: ChurchData, textures: ChurchTextures, withConfessional: boolean): ChurchView {
  const root = new Group()
  const cloths: MeshBasicMaterial[] = []
  data.groups
    .filter((group) => withConfessional || !group.name.startsWith('confessionario'))
    .forEach((group) => {
      const material = materialOf(group, data, textures)
      const mesh = new Mesh(geometryOf(group), material)
      mesh.scale.setScalar(data.reach)
      mesh.updateMatrix()
      mesh.matrixAutoUpdate = false
      if (group.map === 'tint' && material instanceof MeshBasicMaterial) cloths.push(material)
      root.add(mesh)
    })
  const tint = (color: string) => cloths.forEach((material) => material.color.set(color))
  tint(DEFAULT_CLOTH)
  return { root, tint }
}
