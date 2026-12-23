import type { BodyStyle } from '../figureFile'
import type { Detail } from './assemble'
import { ARM_BONES, LEG_BONES, collarPiece, cuffPieces, robePiece, shirt, topBounds, trousersPiece, type TorsoFit } from './garments'
import { headPieces } from './head'
import { handPiece, shoePieces } from './limbs'
import type { Piece } from './pieces'
import { B, SIDES, type Rig } from '../skeleton'
import { albSleeves, cassockTop, chasublePieces, robeSkirt, stolePiece, surplicePiece } from './vestments'

const VESTMENT_BASE = '#4f7a3a'

const LINEN = '#f7f4ec'
const CASSOCK = '#2a272d'
const LIPS = '#a8615a'
const MAN: TorsoFit = { shoulder: 1, chest: 1, waist: 1, hip: 1 }
const WOMAN: TorsoFit = { shoulder: 0.86, chest: 0.9, waist: 0.82, hip: 1, bust: 1 }
const PRIEST_HEAD = { skin: '#e0b092', hair: '#6d635b', lips: LIPS, jaw: 1.09, glasses: true, cropped: true } as const

const hands = (rig: Rig, color: string) => SIDES.map((side) => handPiece(rig, side, color))

function faithful(rig: Rig): readonly Piece[] {
  const skin = '#d9a982'
  return [
    {
      shape: shirt(rig, MAN, { shoulder: 0.056, elbow: 0.047, wrist: 0.034 }, -0.015, 0.497),
      ...topBounds(rig),
      step: 0.0165,
      color: '#3f5476',
      skin: { bones: ARM_BONES },
      keep: 0.32,
    },
    collarPiece(rig, '#f4f1ea'),
    ...cuffPieces(rig, '#4d6388', 0.0395),
    trousersPiece(rig, '#3b3a40'),
    ...shoePieces(rig, '#3a281c'),
    ...hands(rig, skin),
    ...headPieces(rig, { skin, hair: '#3b2a1d', lips: LIPS, jaw: 1 }),
  ]
}

function woman(rig: Rig): readonly Piece[] {
  const skin = '#e3b894'
  return [
    {
      shape: shirt(rig, WOMAN, { shoulder: 0.049, elbow: 0.041, wrist: 0.031 }, 0.07, 0.485),
      ...topBounds(rig),
      step: 0.0155,
      color: '#9a5a55',
      skin: { bones: ARM_BONES },
      keep: 0.32,
    },
    ...cuffPieces(rig, '#7f4642', 0.0355),
    robePiece(rig, { top: 0.17, hem: -0.86, waist: [0.136, 0.106], foot: [0.235, 0.195], folds: 0.013 }, '#4f5d78', { skin: { bones: [...LEG_BONES, B.Spine], softness: 4e-3 } }),
    ...shoePieces(rig, '#2f2622'),
    ...hands(rig, skin),
    ...headPieces(rig, { skin, hair: '#5a3a24', lips: '#b0605b', jaw: 0.9, longHair: true, veil: '#f4efe4' }),
  ]
}

function celebrant(rig: Rig): readonly Piece[] {
  return [
    ...albSleeves(rig, LINEN),
    robeSkirt(rig, LINEN),
    ...chasublePieces(rig, MAN, VESTMENT_BASE),
    collarPiece(rig, LINEN),
    ...shoePieces(rig, '#2a2420'),
    ...hands(rig, PRIEST_HEAD.skin),
    ...headPieces(rig, PRIEST_HEAD),
  ]
}

function confessor(rig: Rig): readonly Piece[] {
  return [
    cassockTop(rig, MAN, CASSOCK),
    robeSkirt(rig, CASSOCK),
    surplicePiece(rig, MAN, LINEN),
    stolePiece(rig, MAN, VESTMENT_BASE),
    collarPiece(rig, LINEN),
    ...shoePieces(rig, '#1d1a18'),
    ...hands(rig, PRIEST_HEAD.skin),
    ...headPieces(rig, PRIEST_HEAD),
  ]
}

export const FIGURE_PIECES: Readonly<Record<BodyStyle, (rig: Rig) => readonly Piece[]>> = {
  faithful,
  woman,
  celebrant,
  confessor,
  crowdMan: faithful,
  crowdWoman: woman,
}

const CROWD: Detail = { keep: 0.16, error: 0.03 }

export const FIGURE_DETAIL: Readonly<Partial<Record<BodyStyle, Detail>>> = { crowdMan: CROWD, crowdWoman: CROWD }
