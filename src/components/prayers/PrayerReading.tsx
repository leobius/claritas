import { useApp } from '../../app/context'
import type { Prayer } from '../../prayers/types'
import { LANGUAGE_LABEL, ROSARY_LANGUAGES } from '../../rosary/language'
import { setPrayerLanguage } from '../../storage/preferences'
import { Segmented } from '../ui/Segmented'
import { PrayerText } from './PrayerText'

const OPTIONS = ROSARY_LANGUAGES.map((id) => ({ id, label: LANGUAGE_LABEL[id] }))

export function PrayerReading({ prayer }: { readonly prayer: Prayer }) {
  const { prefs, updatePrefs } = useApp()
  const language = prayer.latim ? prefs.prayerLanguage : 'portugues'
  return (
    <div className="prayer-reading">
      {prayer.latim && <Segmented label="Língua da oração" options={OPTIONS} value={language} onChange={(next) => updatePrefs((current) => setPrayerLanguage(current, next))} />}
      <PrayerText key={language} prayer={prayer} language={language} />
    </div>
  )
}
