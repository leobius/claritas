import { useState } from 'react'
import { useApp } from '../../app/context'
import { markNoticeSeen } from '../../storage/preferences'
import { readDamaged } from '../../storage/store'

const FAILED = 'Não foi possível guardar. Libere espaço no celular e tente de novo.'
const DAMAGED = 'Uma parte do que estava guardado não abriu. O original ficou separado neste aparelho e vai junto na cópia de segurança.'

export function StorageNotice({ saveFailed }: { readonly saveFailed: boolean }) {
  const { prefs, updatePrefs } = useApp()
  const [damaged] = useState(() => Object.keys(readDamaged()).toSorted().join(','))
  const key = `danificado:${damaged}`
  const isDamaged = damaged !== '' && prefs.onboardingSeen && !prefs.noticesSeen.includes(key)
  const message = saveFailed ? FAILED : isDamaged ? DAMAGED : ''
  return (
    <div className="storage-notice" role="status">
      {message && <p>{message}</p>}
      {message === DAMAGED && (
        <button type="button" className="button secondary small" onClick={() => updatePrefs((p) => markNoticeSeen(p, key))}>
          Entendi
        </button>
      )}
    </div>
  )
}
