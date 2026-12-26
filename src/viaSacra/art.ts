import type { ArtImage } from '../content/images'
import { STATIONS } from './stations'

const COMMONS = 'https://commons.wikimedia.org/wiki/File:Chiesa_di_San_Polo_(Venice)_-_VIA_CRUCIS_'

const FILES = [
  'I_-_Jesus_is_sentenced_to_death_by_Giandomenico_Tiepolo.jpg',
  'II_-_Jesus_carries_his_cross_by_Giandomenico_Tiepolo.jpg',
  'III_-_Jesus_falls_the_first_time_by_Giandomenico_Tiepolo.jpg',
  'IV_-_Jesus_meets_his_mother_by_Giandomenico_Tiepolo.jpg',
  'V_-_Simon_of_Cyrene_helps_Jesus_carry_the_cross_by_Giandomenico_Tiepolo.jpg',
  'VI_-_Veronica_wipes_the_face_of_Jesus_by_Giandomenico_Tiepolo.jpg',
  'VII_-_Jesus_falls_the_second_time_by_Giandomenico_Tiepolo.jpg',
  'VIII_-_Jesus_meets_the_women_of_Jerusalem_who_weep_by_Giandomenico_Tiepolo.jpg',
  'IX_-_Jesus_falls_the_third_time.jpg',
  'X_-_Jesus_is_stripped_of_his_garments.jpg',
  'XI_-_Jesus_is_nailed_to_the_cross.jpg',
  'XII_-_Jesus_dies_on_the_cross.jpg',
  'XIII_-_Jesus_down_from_the_cross_and_his_body_is_returned_to_his_mother.jpg',
  'XIV_-_Entombment_of_Christ_by_Giandomenico_Tiepolo.jpg',
] as const

const PAINTINGS: readonly ArtImage[] = FILES.map((file, index) => ({
  arquivo: `/imagens/via-sacra/estacao-${String(index + 1).padStart(2, '0')}.webp`,
  titulo: `${index + 1}ª estação: ${STATIONS[index].titulo}`,
  autor: 'Giandomenico Tiepolo',
  data: '1747 a 1749',
  fonte: `${COMMONS}${file}`,
  licenca: 'Domínio público, foto de Didier Descouens, CC BY-SA 4.0',
}))

export const WAY_COVER = 5

export function stationArt(station: number): ArtImage {
  return PAINTINGS[Math.min(Math.max(station, 1), PAINTINGS.length) - 1]
}
