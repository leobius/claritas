import { useState } from 'react'
import { saveBackupFile } from '../../share/backupFile'
import { backupFileName, createBackup } from '../../storage/backup'

export function SaveFile() {
  const [message, setMessage] = useState('')
  const save = async () => {
    const result = await saveBackupFile(backupFileName(), createBackup())
    if (result === 'falhou') setMessage('Não foi possível guardar a cópia.')
    if (result === 'compartilhado') setMessage('Cópia pronta. Guarde o arquivo num lugar seguro.')
  }
  return (
    <>
      <div className="account-answers">
        <button type="button" className="button primary wide" onClick={() => void save()}>
          Guardar tudo num arquivo
        </button>
      </div>
      <p className="account-hint" role="status">
        {message}
      </p>
    </>
  )
}
