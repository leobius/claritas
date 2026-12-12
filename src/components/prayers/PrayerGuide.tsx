import { useState } from 'react'
import type { GuideSection } from '../../prayers/types'

export function PrayerGuide({ sections }: { readonly sections: readonly GuideSection[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id)
  const active = sections.find((s) => s.id === activeId) ?? sections[0]
  if (!active) return null
  return (
    <section className="panel guide" aria-label="Guia da oração">
      <div className="segmented" role="tablist">
        {sections.map((section) => (
          <button
            key={section.id}
            type="button"
            role="tab"
            aria-selected={section.id === active.id}
            className={section.id === active.id ? 'segment is-active' : 'segment'}
            onClick={() => setActiveId(section.id)}
          >
            {section.titulo}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="guide-body">
        {active.paragrafos.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="reading">{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
