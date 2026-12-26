import { useApp } from '../../app/context'
import { gatheringFrom } from '../../together/link'
import type { Gathering } from '../../together/types'
import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'
import { LivingRosaryInviteCard } from './LivingRosaryInviteCard'
import { MeetingInviteCard } from './MeetingInviteCard'
import { NovenaInviteCard } from './NovenaInviteCard'
import { PrayerRequestCard } from './PrayerRequestCard'

const TITLES: Readonly<Record<Gathering['tipo'], string>> = {
  rosario: 'Um lugar no Rosário Vivo',
  terco: 'Terço na mesma hora',
  novena: 'Rezar uma novena junto',
  pedido: 'Pedido de oração',
  missa: 'Ir à Santa Missa junto',
}

function InviteCard({ invite }: { readonly invite: Gathering }) {
  if (invite.tipo === 'rosario') return <LivingRosaryInviteCard invite={invite} />
  if (invite.tipo === 'novena') return <NovenaInviteCard invite={invite} />
  if (invite.tipo === 'pedido') return <PrayerRequestCard invite={invite} />
  return <MeetingInviteCard invite={invite} />
}

function eyebrowOf({ tipo, de }: Gathering): string {
  if (de === '') return 'Um convite para você'
  return tipo === 'pedido' ? `${de} pede a sua oração` : `${de} chama você`
}

export function InviteScreen({ link }: { readonly link: string }) {
  const { open } = useApp()
  const invite = gatheringFrom(link)
  if (!invite) {
    return (
      <div className="page">
        <PageHeader showBack title="Convite" />
        <EmptyState icon="terco" title="Este convite chegou incompleto" actions={<button type="button" className="button primary" onClick={() => open({ kind: 'junto' })}>Rezar junto</button>}>
          Peça para mandarem de novo, ou comece você.
        </EmptyState>
      </div>
    )
  }
  return (
    <div className="page">
      <PageHeader showBack eyebrow={eyebrowOf(invite)} title={TITLES[invite.tipo]} />
      <InviteCard invite={invite} />
    </div>
  )
}
