import type { LiturgicalDay } from '../../liturgy/types'
import { sundayCycle, weekdayCycle } from '../../missal'
import { citationExample } from '../../missal/lectionary/citation'
import { FoldItem } from './FoldItem'

const LIST = new Intl.ListFormat('pt-BR', { type: 'conjunction' })

interface OtherReading {
  readonly name?: string
  readonly text: string
}

function otherReadings(note: string): readonly OtherReading[] {
  return note.replace(/\.$/, '').split('. ').map((sentence) => {
    const [name, ...rest] = sentence.split(': ')
    return rest.length > 0 ? { name, text: rest.join(': ') } : { text: sentence }
  })
}

export function OtherReadings({ note }: { readonly note: string }) {
  const readings = otherReadings(note)
  const names = readings.flatMap(({ name }) => (name ? [name] : []))
  return (
    <FoldItem title="Outras leituras deste dia" note={LIST.format(names)}>
      <ul className="other-masses">
        {readings.map(({ name, text }) => (
          <li key={text}>
            {name && <strong>{name}</strong>} {text}
          </li>
        ))}
      </ul>
    </FoldItem>
  )
}

function CitationKey({ gospel }: { readonly gospel: string }) {
  const example = citationExample(gospel)
  if (!example) return null
  return (
    <>
      <dl className="reading-key">
        <div>
          <dt>{example.abbreviation}</dt>
          <dd>livro: {example.book}</dd>
        </div>
        <div>
          <dt>{example.chapter}</dt>
          <dd>capítulo, o número grande</dd>
        </div>
        <div>
          <dt>{example.verses}</dt>
          <dd>versículos, os números pequenos</dd>
        </div>
      </dl>
      <p>O ponto pula versículos. A letra marca só uma parte do versículo.</p>
      <p>Nos salmos há dois números, porque as Bíblias contam de dois jeitos. Procure por qualquer um deles.</p>
    </>
  )
}

function yearLabel(day: LiturgicalDay): string {
  if (day.isSunday) return `Ano ${sundayCycle(day)}`
  return weekdayCycle(day) === 'I' ? 'Ano ímpar' : 'Ano par'
}

export function HowToFind({ day, gospel }: { readonly day: LiturgicalDay; readonly gospel: string }) {
  return (
    <FoldItem title="Como achar na Bíblia">
      <CitationKey gospel={gospel} />
      <p>{yearLabel(day)} do Lecionário Romano usado no Brasil. Numa festa própria, a sua paróquia pode usar outras leituras.</p>
    </FoldItem>
  )
}
