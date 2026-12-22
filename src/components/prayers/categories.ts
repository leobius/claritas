import type { Prayer, PrayerCategory } from '../../prayers/types'
import type { IconName } from '../ui/Icon'

export const CATEGORY_INFO: Readonly<Record<PrayerCategory, { readonly label: string; readonly short: string; readonly intro: string; readonly icon: IconName }>> = {
  basicas: { short: 'Primeiras', label: 'As primeiras orações', intro: 'As que todo católico sabe de cor. Comece por aqui.', icon: 'cruz' },
  marianas: { short: 'Marianas', label: 'Com Nossa Senhora', intro: 'Orações à Mãe de Deus, rezadas há séculos.', icon: 'estrela' },
  momentos: { short: 'Do dia', label: 'Momentos do dia', intro: 'Ao acordar, às refeições, à noite, antes de dormir.', icon: 'hoje' },
  santos: { short: 'Santos e anjos', label: 'Aos santos e aos anjos', intro: 'Pedir a intercessão de quem já está com Deus.', icon: 'santos' },
  salmos: { short: 'Salmos', label: 'Salmos', intro: 'A oração de Israel, que Jesus rezou e a Igreja reza todos os dias.', icon: 'aprender' },
  novenas: { short: 'Novenas', label: 'Novenas', intro: 'Nove dias de oração por uma intenção.', icon: 'oracoes' },
}

export const CATEGORY_ORDER: readonly PrayerCategory[] = ['basicas', 'marianas', 'momentos', 'santos', 'salmos', 'novenas']

export function groupPrayers(prayers: readonly Prayer[]): readonly (readonly [PrayerCategory, readonly Prayer[]])[] {
  return CATEGORY_ORDER.map((category) => [category, prayers.filter((p) => p.categoria === category)] as const).filter(
    ([, list]) => list.length > 0,
  )
}

export function savedTypeOf(prayer: Prayer): 'salmo' | 'oracao' {
  return prayer.categoria === 'salmos' ? 'salmo' : 'oracao'
}
