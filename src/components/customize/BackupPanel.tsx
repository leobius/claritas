import { useRef, useState, type ChangeEvent } from 'react'
import { backupFileName, createBackup, restoreBackup } from '../../storage/backup'
import { saveBackupFile } from '../../share/backupFile'

const RELOAD_DELAY_MS = 1400

const FAILURES = {
  invalido: 'Este arquivo não é uma cópia da Claritas.',
  'sem-espaco': 'Não foi possível gravar neste aparelho. Libere espaço e tente de novo.',
} as const

function restoredLabel(notes: number): string {
  if (notes === 0) return 'Cópia trazida de volta.'
  return notes === 1 ? 'Cópia trazida de volta, com 1 dia de anotações.' : `Cópia trazida de volta, com ${notes} dias de anotações.`
}

async function readText(file: File): Promise<string | undefined> {
  try {
    return await file.text()
  } catch (error) {
    console.error('Falha ao ler a cópia', error)
    return undefined
  }
}

export function BackupPanel() {
  const input = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')

  const save = async () => {
    const result = await saveBackupFile(backupFileName(), createBackup())
    if (result === 'falhou') setMessage('Não foi possível guardar a cópia.')
    if (result === 'compartilhado') setMessage('Cópia pronta. Guarde o arquivo num lugar seguro.')
  }

  const restore = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const text = await readText(file)
    if (text === undefined) {
      setMessage('Não foi possível ler o arquivo. Tente escolher de novo.')
      return
    }
    const result = restoreBackup(text)
    if (!result.ok) {
      setMessage(FAILURES[result.reason])
      return
    }
    setMessage(restoredLabel(result.notes))
    document.body.inert = true
    setTimeout(() => window.location.reload(), RELOAD_DELAY_MS)
  }

  return (
    <section className="panel center">
      <h2 className="panel-title">Cópia das suas anotações</h2>
      <p className="panel-intro">
        O caderno, os salvos, as novenas e a sua paróquia ficam só neste aparelho. As fotos não entram na cópia. Guarde uma cópia de vez em quando, ou antes de trocar de celular. Ao trazer uma cópia de volta,
        nada do que está aqui se perde: as anotações se juntam. A cópia também leva o seu nome, as preferências e os santos que você conheceu. As pessoas por quem você reza
        não entram nela.
      </p>
      <button type="button" className="button secondary" onClick={() => void save()}>
        Guardar uma cópia
      </button>
      <button type="button" className="button secondary" onClick={() => input.current?.click()}>
        Trazer uma cópia de volta
      </button>
      <input ref={input} type="file" accept="application/json,.json" hidden onChange={(event) => void restore(event)} />
      <p className="summary-note" role="status">
        {message}
      </p>
    </section>
  )
}
