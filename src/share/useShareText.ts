import { useState } from 'react'
import type { ShareResult } from './shareCard'
import { shareText } from './shareText'

const MESSAGES: Readonly<Partial<Record<ShareResult, string>>> = {
  copiado: 'Mensagem copiada. É só colar na conversa.',
  falhou: 'Não foi possível abrir o envio neste aparelho.',
}

interface ShareText {
  readonly message: string
  readonly send: (title: string, text: string) => Promise<boolean>
}

export function useShareText(): ShareText {
  const [message, setMessage] = useState('')
  const send = async (title: string, text: string) => {
    const result = await shareText(title, text)
    setMessage(MESSAGES[result] ?? '')
    return result === 'compartilhado' || result === 'copiado'
  }
  return { message, send }
}
