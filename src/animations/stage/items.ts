import { BoxGeometry, CircleGeometry, CylinderGeometry, DoubleSide, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshLambertMaterial, PlaneGeometry, SphereGeometry, Vector2, type Material, type Object3D } from 'three'
import type { ItemName } from '../choreography'

type Profile = readonly (readonly [number, number])[]

const CHALICE: Profile = [
  [0.001, 0],
  [0.072, 0],
  [0.07, 0.012],
  [0.034, 0.028],
  [0.014, 0.052],
  [0.013, 0.082],
  [0.029, 0.098],
  [0.013, 0.114],
  [0.014, 0.132],
  [0.044, 0.152],
  [0.058, 0.186],
  [0.062, 0.232],
  [0.057, 0.232],
  [0.05, 0.19],
  [0.001, 0.168],
]
const PATEN: Profile = [
  [0.001, 0],
  [0.05, 0],
  [0.086, 0.012],
  [0.084, 0.015],
  [0.048, 0.005],
  [0.001, 0.005],
]
const CIBORIUM: Profile = [
  [0.001, 0],
  [0.05, 0],
  [0.049, 0.01],
  [0.016, 0.028],
  [0.013, 0.055],
  [0.024, 0.066],
  [0.013, 0.078],
  [0.055, 0.1],
  [0.069, 0.13],
  [0.068, 0.165],
  [0.001, 0.18],
]
const CRUET: Profile = [
  [0.001, 0],
  [0.03, 0],
  [0.036, 0.03],
  [0.028, 0.07],
  [0.012, 0.095],
  [0.012, 0.118],
  [0.019, 0.13],
]
const LATHE_SEGMENTS = 24
const HOST_RADIUS = 0.044
const DESK_SLOPE = 0.333

interface ItemMaterials {
  readonly gold: Material
  readonly host: Material
  readonly paper: Material
  readonly leather: Material
  readonly linen: Material
  readonly wine: Material
  readonly water: Material
  readonly ink: Material
}

export interface Items {
  readonly root: Group
  readonly find: (name: ItemName) => Object3D
  readonly names: readonly ItemName[]
}

const lathe = (profile: Profile, material: Material) => new Mesh(new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), LATHE_SEGMENTS), material)

function group(...parts: readonly Object3D[]): Group {
  const holder = new Group()
  holder.add(...parts)
  return holder
}

function moved<T extends Object3D>(object: T, x: number, y: number, z: number): T {
  object.position.set(x, y, z)
  return object
}

function host(m: ItemMaterials): Group {
  const disc = new Mesh(new CylinderGeometry(HOST_RADIUS, HOST_RADIUS, 0.004, 36).rotateX(Math.PI / 2), m.host)
  const upright = moved(new Mesh(new PlaneGeometry(0.004, 0.04), m.ink), 0, 0, -0.0026)
  const across = moved(new Mesh(new PlaneGeometry(0.024, 0.004), m.ink), 0, 0.006, -0.0026)
  return group(moved(group(disc, upright, across), 0, HOST_RADIUS, 0))
}

function halfHost(side: 1 | -1): (m: ItemMaterials) => Group {
  return (m) => {
    const half = new Mesh(new CylinderGeometry(HOST_RADIUS, HOST_RADIUS, 0.004, 20, 1, false, 0, Math.PI).rotateX(Math.PI / 2), m.host)
    half.rotation.z = side > 0 ? 0 : Math.PI
    return group(moved(group(half), 0, HOST_RADIUS, 0))
  }
}

function openBook(m: ItemMaterials, width: number, height: number): Group {
  const page = (side: 1 | -1) => {
    const sheet = moved(new Mesh(new BoxGeometry(width, 0.018, height), m.paper), side * (width / 2 + 0.002), 0.014, 0)
    sheet.rotation.z = side * 0.09
    const lines = Array.from({ length: 7 }, (_, i) => moved(new Mesh(new PlaneGeometry(width * 0.72, 0.006).rotateX(-Math.PI / 2), m.ink), side * (width / 2 + 0.002), 0.0255 + 0.0003 * i, -height * 0.32 + (i * height * 0.64) / 6))
    return group(sheet, ...lines)
  }
  const cover = new Mesh(new BoxGeometry(width * 2 + 0.02, 0.008, height + 0.02), m.leather)
  return group(cover, page(1), page(-1))
}

function missal(m: ItemMaterials): Group {
  const book = openBook(m, 0.17, 0.25)
  book.rotation.x = 0.42
  book.position.set(0, 0.095, 0)
  const stand = moved(new Mesh(new BoxGeometry(0.26, 0.012, 0.2), m.gold), 0, 0.006, 0)
  const prop = moved(new Mesh(new BoxGeometry(0.2, 0.09, 0.012), m.gold), 0, 0.05, -0.07)
  return group(stand, prop, book)
}

function processionalCross(m: ItemMaterials): Group {
  const pole = moved(new Mesh(new CylinderGeometry(0.013, 0.014, 1.75, 10), m.gold), 0, -0.02, 0)
  const knob = moved(new Mesh(new SphereGeometry(0.034, 14, 10), m.gold), 0, 0.86, 0)
  const upright = moved(new Mesh(new BoxGeometry(0.036, 0.5, 0.022), m.gold), 0, 1.13, 0)
  const across = moved(new Mesh(new BoxGeometry(0.32, 0.036, 0.022), m.gold), 0, 1.21, 0)
  const tips = [
    [0, 1.39],
    [0.17, 1.21],
    [-0.17, 1.21],
  ].map(([x, y]) => moved(new Mesh(new SphereGeometry(0.026, 12, 8), m.gold), x, y, 0))
  return group(pole, knob, upright, across, ...tips)
}

function cruets(m: ItemMaterials): Group {
  const tray = new Mesh(new BoxGeometry(0.2, 0.01, 0.1), m.gold)
  return group(tray, moved(lathe(CRUET, m.wine), -0.05, 0.006, 0), moved(lathe(CRUET, m.water), 0.05, 0.006, 0))
}

function corporal(m: ItemMaterials): Group {
  return group(moved(new Mesh(new PlaneGeometry(0.46, 0.42).rotateX(-Math.PI / 2), m.linen), 0, 0.004, 0))
}

const BUILDERS: Readonly<Record<ItemName, (m: ItemMaterials) => Object3D>> = {
  calice: (m) => group(lathe(CHALICE, m.gold), moved(new Mesh(new CircleGeometry(0.052, 24).rotateX(-Math.PI / 2), m.wine), 0, 0.206, 0)),
  patena: (m) => lathe(PATEN, m.gold),
  hostia: host,
  metadeEsquerda: halfHost(1),
  metadeDireita: halfHost(-1),
  missal,
  livro: (m) => {
    const book = openBook(m, 0.2, 0.3)
    book.rotation.x = DESK_SLOPE
    return group(book)
  },
  cruz: processionalCross,
  ambula: (m) => lathe(CIBORIUM, m.gold),
  galhetas: cruets,
  corporal,
}

export function buildItems(gold: Material): Items {
  const materials: ItemMaterials = {
    gold,
    host: new MeshBasicMaterial({ color: '#fdf6e4', side: DoubleSide }),
    paper: new MeshLambertMaterial({ color: '#fbf5e6' }),
    leather: new MeshLambertMaterial({ color: '#8a2c2a' }),
    linen: new MeshLambertMaterial({ color: '#ffffff', side: DoubleSide }),
    wine: new MeshLambertMaterial({ color: '#7a1c2b' }),
    water: new MeshLambertMaterial({ color: '#cfe3ea', transparent: true, opacity: 0.8 }),
    ink: new MeshBasicMaterial({ color: '#c9ad80' }),
  }
  const names = Object.keys(BUILDERS) as ItemName[]
  const built = new Map(names.map((name) => [name, BUILDERS[name](materials)] as const))
  const root = new Group()
  built.forEach((object) => {
    object.traverse((part) => (part.castShadow = part instanceof Mesh))
    root.add(object)
  })
  return {
    root,
    names,
    find(name) {
      const object = built.get(name)
      if (!object) throw new Error(`Objeto desconhecido na cena: ${name}`)
      return object
    },
  }
}
