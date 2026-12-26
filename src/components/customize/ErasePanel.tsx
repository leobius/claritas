import { useState } from 'react'
import { useCloud } from '../../cloud/client'
import { clearCameraFiles } from '../../parish/cameraFiles'
import { clearSharedFiles } from '../../share/sharedFiles'
import { eraseEverything } from '../../storage/erase'
import { erasePhotos } from '../../storage/photos'
import { ConfirmDialog } from '../ui/ConfirmDialog'

export function ErasePanel() {
  const { session, account } = useCloud()
  const isInside = session.status === 'dentro' || session.status === 'sem-perfil'
  const [asking, setAsking] = useState(false)
  const [failed, setFailed] = useState(false)
  const erase = async () => {
    setAsking(false)
    if (isInside) await account.leave().catch((error: unknown) => console.error('Falha ao sair da conta', error))
    const cleared = await Promise.all([clearSharedFiles(), clearCameraFiles(), erasePhotos()])
    if (!eraseEverything() || cleared.includes(false)) {
      setFailed(true)
      return
    }
    window.location.reload()
  }
  return (
    <section className="panel">
      <h2 className="panel-title">Apagar tudo</h2>
      <p className="panel-intro">Tira deste aparelho o nome, o caderno, os salvos, as novenas, as pessoas por quem você reza, a sua paróquia com as fotos, os lembretes e as preferências. Não dá para desfazer.{isInside && ' Você também sai da conta, e a cópia guardada nela continua lá.'}</p>
      <div className="panel-actions">
        <button type="button" className="button secondary small danger" onClick={() => setAsking(true)}>
          Apagar meus dados
        </button>
      </div>
      <p className="summary-note" role="status">
        {failed && 'Este aparelho não deixou apagar. Você pode limpar os dados nas configurações do celular.'}
      </p>
      <ConfirmDialog open={asking} title="Apagar tudo o que é seu na Claritas?" confirmLabel="Apagar" onConfirm={() => void erase()} onCancel={() => setAsking(false)} />
    </section>
  )
}
