import type { ReactNode } from 'react'
import { useApp } from '../../app/context'
import { useCloud, type Session } from '../../cloud/client'
import type { Page } from '../../navigation/routes'
import { activeSpecial } from '../../specials'
import { visibleNovenas } from '../../storage/novenas'
import { Icon, type IconName } from '../ui/Icon'

interface ItemProps {
  readonly icon: IconName
  readonly label: string
  readonly detail?: string
  readonly onClick: () => void
}

interface Props {
  readonly go: (action: () => void) => () => void
}

function Item({ icon, label, detail, onClick }: ItemProps) {
  return (
    <li>
      <button type="button" className="menu-item" data-tour={label} onClick={onClick}>
        <Icon name={icon} />
        <span>{label}</span>
        {detail && <small>{detail}</small>}
      </button>
    </li>
  )
}

function PageItem({ go, page, ...item }: Omit<ItemProps, 'onClick'> & Props & { readonly page: Page }) {
  const { open } = useApp()
  return <Item {...item} onClick={go(() => open(page))} />
}

function Group({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <section className="menu-group" aria-label={title}>
      <h2>{title}</h2>
      <ul>{children}</ul>
    </section>
  )
}

function YourSpace({ go }: Props) {
  const { novenas, todayKey, saved, selectTab } = useApp()
  const running = visibleNovenas(novenas, todayKey).length
  return (
    <Group title="Seu espaço">
      <PageItem go={go} icon="hoje" label="Meu dia com Deus" page={{ kind: 'rotina' }} />
      <PageItem go={go} icon="igreja" label="Minha paróquia" page={{ kind: 'paroquia' }} />
      <Item icon="oracoes" label="Novenas" detail={running > 0 ? `${running} em andamento` : undefined} onClick={go(() => selectTab('oracoes', { parte: 'novenas' }))} />
      <Item icon="caderno" label="Caderno da Santa Missa" onClick={go(() => selectTab('missario', { parte: 'caderno' }))} />
      <PageItem go={go} icon="salvos" label="Salvos" detail={saved.length > 0 ? String(saved.length) : undefined} page={{ kind: 'salvos' }} />
    </Group>
  )
}

function WithOthers({ go, isWallOpen }: Props & { readonly isWallOpen: boolean }) {
  const { livingRosary } = useApp()
  return (
    <Group title="Uns pelos outros">
      {isWallOpen && <PageItem go={go} icon="maos" label="Mural de orações" page={{ kind: 'mural' }} />}
      <PageItem go={go} icon="terco" label="Rezar junto" detail={livingRosary ? 'Rosário Vivo' : undefined} page={{ kind: 'junto' }} />
      <PageItem go={go} icon="coracao" label="Rezar por alguém" page={{ kind: 'pessoas' }} />
    </Group>
  )
}

function Discover({ go }: Props) {
  const { todayKey, selectTab } = useApp()
  const special = activeSpecial(todayKey)?.special
  return (
    <Group title="Descobrir">
      {special && <PageItem go={go} icon="estrela" label={special.titulo} page={{ kind: 'especial', id: special.id }} />}
      <PageItem go={go} icon="calendario" label="Calendário" page={{ kind: 'calendario' }} />
      <PageItem go={go} icon="casa" label="Costumes e tradições" page={{ kind: 'costumes' }} />
      <PageItem go={go} icon="ajuda" label="Perguntas" page={{ kind: 'perguntas' }} />
      <PageItem go={go} icon="nota" label="Cantos litúrgicos" page={{ kind: 'tema', id: 'canto' }} />
      <Item icon="missario" label="Missa tridentina" onClick={go(() => selectTab('missario', { parte: 'tridentina' }))} />
    </Group>
  )
}

function accountLabel({ status, profile }: Session): { readonly label: string; readonly detail?: string } {
  return status === 'dentro' ? { label: 'Sua conta', detail: profile?.nome } : { label: 'Entrar ou criar conta' }
}

export function MenuPlaces({ go }: Props) {
  const { session } = useCloud()
  const isCloudOn = session.status !== 'desligada'
  return (
    <nav aria-label="Mais lugares da Claritas">
      <YourSpace go={go} />
      <WithOthers go={go} isWallOpen={isCloudOn} />
      <Group title="Ler e consultar">
        <PageItem go={go} icon="aprender" label="Bíblia" page={{ kind: 'biblia' }} />
        <PageItem go={go} icon="livro" label="Catecismo" page={{ kind: 'catecismo' }} />
        <PageItem go={go} icon="letras" label="Glossário" page={{ kind: 'glossario' }} />
      </Group>
      <Discover go={go} />
      <Group title="Claritas">
        <PageItem go={go} icon="porta" label="Nunca fui, ou faz tempo" page={{ kind: 'caminho', id: 'primeira-vez' }} />
        <PageItem go={go} icon="compartilhar" label="Chamar para a Santa Missa" page={{ kind: 'convites' }} />
        <PageItem go={go} icon="telefone" label="Preciso de ajuda" page={{ kind: 'ajuda' }} />
        {isCloudOn && <PageItem go={go} icon="pessoa" {...accountLabel(session)} page={{ kind: 'conta' }} />}
        <PageItem go={go} icon="engrenagem" label="Ajustes" page={{ kind: 'ajustes' }} />
      </Group>
    </nav>
  )
}
