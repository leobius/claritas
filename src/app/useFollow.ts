import type { PathTarget } from '../paths/types'
import { topicById } from '../learn/topics'
import { INVITES } from '../share/invites'
import { shareText } from '../share/shareText'
import { useApp } from './context'

export function useFollow(): (target: PathTarget) => void {
  const { open, back, selectTab } = useApp()
  return (target) => {
    if (target.tipo === 'caminho') return open({ kind: 'caminho', id: target.id })
    if (target.tipo === 'fechar') return void back()
    if (target.tipo === 'pagina') return open(target.page)
    if (target.tipo === 'convite') {
      const invite = INVITES.find((item) => item.id === target.id)
      if (invite) void shareText(invite.rotulo, invite.texto)
      return
    }
    const topic = target.tab === 'aprender' ? topicById(target.parte) : undefined
    if (topic) return open({ kind: 'tema', id: topic.id })
    selectTab(target.tab, target.parte ? { parte: target.parte } : undefined)
  }
}
