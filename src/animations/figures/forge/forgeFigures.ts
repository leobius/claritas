import { encodeFigures, type BodyStyle, type FigureData } from '../figureFile'
import { assembleFigure } from './assemble'
import { FIGURE_DETAIL, FIGURE_PIECES } from './styles'

export async function forgeFigures(): Promise<Uint8Array> {
  const styles = Object.keys(FIGURE_PIECES) as BodyStyle[]
  const figures = await Promise.all(styles.map(async (style): Promise<readonly [BodyStyle, FigureData]> => [style, await assembleFigure(FIGURE_PIECES[style], FIGURE_DETAIL[style])]))
  return encodeFigures(Object.fromEntries(figures) as Record<BodyStyle, FigureData>)
}
