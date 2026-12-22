import { vec, type Vec3 } from '../body'
import type { Move } from '../choreography'

type Triple = readonly [number, number, number]

const point = ([x, y, z]: Triple): Vec3 => vec(x, y, z)

function move(from: Triple, to: Triple, target: Triple, fov: number, targetTo: Triple = target): Move {
  return { from: { position: point(from), target: point(target), fov }, to: { position: point(to), target: point(targetTo), fov } }
}

export const MOVES = {
  nave: move([0.12, 2.15, -6.1], [0.06, 2.05, -5.3], [0, 1.65, 3.5], 47),
  procissao: move([1.12, 2.5, 1.5], [0.95, 2.35, 1.1], [-0.2, 1.05, -4.2], 45),
  chegada: move([0.12, 1.95, -3.5], [0.06, 1.85, -2.9], [0, 1.45, 2.6], 46),
  altar: move([0.55, 2.15, 0.55], [0.36, 2.1, 0.95], [0, 1.74, 4], 40),
  altarPerto: move([0.6, 2.08, 1.95], [0.42, 2.02, 2.15], [0, 1.6, 3.7], 38),
  altarLado: move([-1.5, 1.98, 1.6], [-1.28, 1.94, 1.95], [0.1, 1.66, 3.9], 42),
  elevacao: move([0.34, 1.3, 0.9], [0.2, 1.36, 1.3], [0, 2.3, 4], 46),
  atras: move([-0.95, 2.35, 5.5], [-0.78, 2.28, 5.25], [0.2, 1.15, -1.5], 50),
  cadeira: move([0.15, 1.78, 0.35], [0.4, 1.74, 0.7], [1.8, 1.42, 2.8], 38),
  cadeiraPerto: move([0.75, 1.7, 0.9], [0.92, 1.68, 1.1], [1.76, 1.58, 2.6], 34),
  ambao: move([-0.1, 1.78, 0.6], [-0.35, 1.74, 0.9], [-1.76, 1.52, 3.1], 38),
  ambaoPerto: move([-0.85, 1.72, 1.35], [-1.0, 1.7, 1.5], [-1.76, 1.66, 3.1], 34),
  ambaoPovo: move([-0.3, 1.72, -3.9], [-0.36, 1.66, -3.3], [-1.55, 1.42, 3], 32),
  povo: move([0.5, 2.1, 1.25], [0.32, 2, 0.8], [0, 0.95, -3.2], 45),
  banco: move([0.6, 1.66, -0.7], [0.38, 1.56, -0.86], [-1.3, 0.92, -2.15], 46),
  rosto: move([-0.42, 1.5, -0.62], [-0.55, 1.47, -0.74], [-1.25, 1.33, -2.07], 39),
  recolhimento: move([-0.3, 1.12, -0.5], [-0.42, 1.08, -0.62], [-1.25, 0.98, -1.88], 38),
  abobada: move([0.12, 1.75, -2.7], [0.08, 1.75, -2.2], [0, 2.1, 4], 54, [0, 4.5, 3.8]),
  vitrais: move([-1.15, 1.75, -0.1], [-1.0, 1.75, 0.15], [3.2, 2.1, -3.4], 46, [3.2, 2.7, -2.9]),
  sacrario: move([0.34, 2.05, 3.7], [0.2, 2.02, 4.15], [0, 2, 6.2], 36),
  saida: move([0.5, 2.5, 2.7], [0.42, 2.6, 2.95], [0, 1.15, -4.5], 47),
} as const satisfies Readonly<Record<string, Move>>

export type MoveName = keyof typeof MOVES
