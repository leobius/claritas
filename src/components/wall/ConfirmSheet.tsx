import { useState } from 'react'
import { failureText, type WallTask } from '../../wall/failures'
import { Sheet } from '../ui/Sheet'

interface Props {
  readonly title: string
  readonly text: string
  readonly confirmLabel: string
  readonly task: WallTask
  readonly work: () => Promise<void>
  readonly onDone: () => void
  readonly onClose: () => void
}

export function ConfirmSheet({ title, text, confirmLabel, task, work, onDone, onClose }: Props) {
  const [isWorking, setIsWorking] = useState(false)
  const [failure, setFailure] = useState('')
  const confirm = async () => {
    setIsWorking(true)
    setFailure('')
    try {
      await work()
      onDone()
    } catch (error) {
      setFailure(failureText(error, task))
      setIsWorking(false)
    }
  }
  return (
    <Sheet title={title} onClose={onClose}>
      <p className="wall-sheet-text">{text}</p>
      <p className="wall-failure" role="alert">{failure}</p>
      <div className="wall-confirm">
        <button type="button" className="button secondary" onClick={onClose}>
          Cancelar
        </button>
        <button type="button" className="button secondary danger" disabled={isWorking} onClick={() => void confirm()}>
          {confirmLabel}
        </button>
      </div>
    </Sheet>
  )
}
