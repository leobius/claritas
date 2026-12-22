import { useApp } from '../../app/context'
import { setTextSize, type TextSize } from '../../storage/preferences'
import { Segmented } from '../ui/Segmented'

const OPTIONS: readonly { readonly id: TextSize; readonly label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'grande', label: 'Grande' },
  { id: 'maior', label: 'Maior' },
]

export function TextSizeField() {
  const { prefs, updatePrefs } = useApp()
  return (
    <>
      <Segmented label="Tamanho da letra" options={OPTIONS} value={prefs.textSize} onChange={(size) => updatePrefs((p) => setTextSize(p, size))} />
      <p className="reading text-size-sample">Ave, Maria, cheia de graça, o Senhor é convosco.</p>
    </>
  )
}
