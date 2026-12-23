import type { ReactNode } from 'react'
import '../../styles/animations.css'
import '../../styles/scene.css'
import { topicById, type TopicId } from '../../learn/topics'
import { PageHeader } from '../ui/PageHeader'
import { ChantsGuide } from './ChantsGuide'
import { ConfessionGuide } from './ConfessionGuide'
import { Gestures } from './Gestures'
import { LiturgicalYear } from './LiturgicalYear'
import { MassGuide } from './MassGuide'
import { NovenaGuide } from './NovenaGuide'
import { RosaryGuide } from './RosaryGuide'
import { SacramentsGuide } from './SacramentsGuide'

const GUIDES: Readonly<Record<TopicId, () => ReactNode>> = {
  missa: () => <MassGuide />,
  gestos: () => <Gestures />,
  ano: () => <LiturgicalYear />,
  terco: () => <RosaryGuide />,
  confissao: () => <ConfessionGuide />,
  sacramentos: () => <SacramentsGuide />,
  novena: () => <NovenaGuide />,
  canto: () => <ChantsGuide />,
}

export function TopicScreen({ id }: { readonly id: TopicId }) {
  const topic = topicById(id)
  return (
    <section className="page learn">
      <PageHeader showBack title={topic?.titulo ?? 'Aprender'} />
      {GUIDES[id]()}
    </section>
  )
}
