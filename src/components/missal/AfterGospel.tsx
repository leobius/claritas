import { useApp } from '../../app/context'
import { useLoaded } from '../../app/useLoaded'
import type { LiturgicalDay } from '../../liturgy/types'
import { readingsFor } from '../../missal/lectionary'
import { findReflection, loadReflections, type Reflection } from '../../missal/reflections'
import { saintNamed } from '../../saints'
import { SaintFace } from '../saints/SaintFace'
import { Icon } from '../ui/Icon'

function Author({ name }: { readonly name: string }) {
  const { open } = useApp()
  const saint = saintNamed(name)
  if (!saint) return <p className="reflection-author">{name}</p>
  return (
    <button type="button" className="reflection-author" onClick={() => open({ kind: 'santo', id: saint.id })}>
      <SaintFace saint={saint} />
      {name}
      <Icon name="avancar" />
    </button>
  )
}

export function ReflectionText({ reflection: { autor, obra, paragrafos } }: { readonly reflection: Reflection }) {
  return (
    <section className="reflection" aria-labelledby="reflection-title">
      <h2 id="reflection-title">Reflexão do dia</h2>
      <Author name={autor} />
      {paragrafos.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p className="reflection-source">{obra}. Tradução nossa.</p>
    </section>
  )
}

export function AfterGospel({ day }: { readonly day: LiturgicalDay }) {
  const { selectTab } = useApp()
  const { value: reflections } = useLoaded('todas', loadReflections)
  const reflection = reflections && findReflection(reflections, readingsFor(day)?.evangelho ?? '', day.key)
  return (
    <>
      {reflection && <ReflectionText reflection={reflection} />}
      <section className="gospel-after">
        <p>Releia devagar. Que frase ficou com você?</p>
        <button type="button" className="button secondary" onClick={() => selectTab('missario', { parte: 'caderno', data: day.key })}>
          Escrever no caderno
        </button>
      </section>
    </>
  )
}
