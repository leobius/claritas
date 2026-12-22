import { useState } from 'react'
import { useApp } from '../../app/context'
import { activeSpecial, currentNotice } from '../../specials'
import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'
import { SourceText } from '../ui/SourceText'
import { SpecialBlockView } from './SpecialBlocks'

export function SpecialScreen({ id, parte }: { readonly id: string; readonly parte?: string }) {
  const { todayKey } = useApp()
  const active = activeSpecial(todayKey)
  const [partId, setPartId] = useState(parte ?? '')
  if (!active || active.special.id !== id) {
    return (
      <div className="page">
        <PageHeader showBack title="Especial" />
        <EmptyState icon="hoje" title="Este especial já terminou">Ele volta na próxima festa.</EmptyState>
      </div>
    )
  }
  const { special } = active
  const part = special.partes.find((item) => item.id === partId) ?? special.partes[0]
  return (
    <article className="page special">
      <PageHeader showBack eyebrow={currentNotice(active, todayKey)?.chamada} title={special.titulo} intro={special.intro} />
      <Segmented label="Partes do especial" options={special.partes.map((item) => ({ id: item.id, label: item.rotulo }))} value={part.id} onChange={setPartId} />
      <div key={part.id} className="special-part">
        {part.blocos.map((block) => (
          <SpecialBlockView key={`${block.tipo}-${block.titulo}`} block={block} active={active} />
        ))}
        <div className="source">
          <p>Fontes</p>
          {part.fontes.map((source) => (
            <p key={source}>
              <SourceText source={source} />
            </p>
          ))}
        </div>
      </div>
    </article>
  )
}
