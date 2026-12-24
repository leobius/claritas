import { useApp } from '../../app/context'
import { LANGUAGE_LABEL, ROSARY_LANGUAGES } from '../../rosary/language'
import { setRosaryLanguage } from '../../storage/preferences'
import { Segmented } from '../ui/Segmented'

const OPTIONS = ROSARY_LANGUAGES.map((id) => ({ id, label: LANGUAGE_LABEL[id] }))

export function LanguageChoice() {
  const { prefs, updatePrefs } = useApp()
  return (
    <div className="voice-choice">
      <Segmented label="Língua" options={OPTIONS} value={prefs.rosaryLanguage} onChange={(language) => updatePrefs((current) => setRosaryLanguage(current, language))} />
      {prefs.rosaryLanguage === 'latim' && <p className="path-note">As orações em latim, com o sentido em português embaixo. A meditação de cada mistério continua em português.</p>}
    </div>
  )
}
