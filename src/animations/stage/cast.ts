import { InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, Vector3, type Object3D, type Texture } from 'three'
import type { Choreography, Frame, Item } from '../choreography'
import { floorAt } from '../church/measures'
import { applyPose, buildFigure, setVestment, type Figure, type FigureMaterials } from '../figureModel'
import type { FigureSet } from '../figures/figureFile'
import { PEOPLE, type Look } from '../figures/looks'
import { B } from '../figures/skeleton'
import type { Items } from './items'

const FINGERS = new Vector3(0, -0.07, 0.01)
const CONTACT = { size: 0.95, lift: 0.02, opacity: 0.5 } as const
const BELOW_GROUND = -10

export interface Cast {
  readonly meshes: readonly Object3D[]
  readonly pose: (frame: Frame) => void
  readonly hold: (items: Items, placed: readonly Item[]) => void
  readonly dress: (color: string) => void
  readonly dispose: () => void
}

function contactShadows(texture: Texture, count: number): InstancedMesh {
  const material = new MeshBasicMaterial({ map: texture, color: '#2c190c', transparent: true, opacity: CONTACT.opacity, depthWrite: false })
  const mesh = new InstancedMesh(new PlaneGeometry(CONTACT.size, CONTACT.size).rotateX(-Math.PI / 2), material, Math.max(1, count))
  mesh.frustumCulled = false
  mesh.renderOrder = 1
  return mesh
}

function lookOf({ looks }: Choreography, index: number): Look | undefined {
  const name = looks?.[index]
  return name ? PEOPLE[name] : undefined
}

function createHolder(figures: readonly Figure[]): Cast['hold'] {
  const left = new Vector3()
  const right = new Vector3()
  const place = (object: Object3D, item: Item) => {
    if (item.actor === undefined) {
      object.position.set(item.at.x, item.at.y, item.at.z)
      object.rotation.set(0, item.yaw ?? 0, 0)
      return
    }
    const { bones, mesh } = figures[item.actor]
    mesh.updateMatrixWorld(true)
    bones[B.HandL].localToWorld(left.copy(FINGERS))
    bones[B.HandR].localToWorld(right.copy(FINGERS))
    const yaw = bones[B.Root].rotation.y
    const middle = left.add(right).multiplyScalar(0.5)
    object.position.set(middle.x + item.at.x * Math.cos(yaw) + item.at.z * Math.sin(yaw), middle.y + item.at.y, middle.z - item.at.x * Math.sin(yaw) + item.at.z * Math.cos(yaw))
    object.rotation.set(0, yaw + (item.yaw ?? 0), 0)
  }
  return (items, placed) => {
    items.names.forEach((name) => (items.find(name).visible = false))
    placed.forEach((item) => {
      const object = items.find(item.name)
      object.visible = true
      place(object, item)
    })
  }
}

export function buildCast(choreography: Choreography, bodies: FigureSet, materials: FigureMaterials, contact: Texture): Cast {
  const figures = choreography.cast.map((style, i) => buildFigure(style, bodies, materials, lookOf(choreography, i)))
  figures.forEach(({ mesh }) => mesh.traverse((part) => (part.castShadow = part instanceof Mesh)))
  const people = (choreography.assembly ?? []).map(({ who, style, scale }) => {
    const figure = buildFigure(style, bodies, materials, PEOPLE[who])
    figure.mesh.scale.setScalar(scale)
    return figure
  })
  const contacts = contactShadows(contact, figures.length + people.length)
  const matrix = new Matrix4()
  const ground = (index: number, x: number, z: number, scale: number, visible: boolean) => {
    contacts.setMatrixAt(index, matrix.makeScale(scale, scale, scale).setPosition(x, visible ? floorAt(z) + CONTACT.lift : BELOW_GROUND, z))
  }
  return {
    meshes: [...figures.map((f) => f.mesh), ...people.map((f) => f.mesh), contacts],
    hold: createHolder(figures),
    dress: (color) => figures.forEach((figure) => setVestment(figure, color)),
    pose(frame) {
      figures.forEach((figure, i) => {
        const pose = frame.actors[i] ?? null
        applyPose(figure, pose)
        if (figure.host) figure.host.visible = frame.hostVisible ?? false
        ground(i, pose?.x ?? 0, pose?.z ?? 0, 1, pose !== null)
      })
      people.forEach((figure, i) => {
        const pose = frame.assembly?.[i] ?? null
        const scale = figure.mesh.scale.x
        applyPose(figure, pose?.body ?? null)
        figure.mesh.position.y = pose?.lift ?? 0
        ground(figures.length + i, (pose?.body.x ?? 0) * scale, (pose?.body.z ?? 0) * scale, scale, pose !== null)
      })
      contacts.instanceMatrix.needsUpdate = true
    },
    dispose: () => [...figures, ...people].forEach((figure) => figure.mesh.skeleton.dispose()),
  }
}
