import type { LiturgicalDay } from '../../liturgy/types'
import { readingsFor } from '../../missal/lectionary'
import { citationExample, readingOptions } from '../../missal/lectionary/citation'

interface ReadingProps {
  readonly label: string
  readonly cell?: string
  readonly onRead?: () => void
}

function Reading({ label, cell, onRead }: ReadingProps) {
  const options = cell ? readingOptions(cell) : []
  if (options.length === 0) return null
  return (
    <li className={onRead ? 'reading-row gospel' : 'reading-row'}>
      <p className="reading-label">{label}</p>
      <ul className="reading-options">
        {options.map(({ main, others }) => (
          <li key={`${main.abbreviation} ${main.place}`}>
            <span className="reading-book">{main.book}</span> <span className="reading-place">{main.place}</span>
            {others.map((other) => (
              <small key={other}>ou {other}</small>
            ))}
          </li>
        ))}
      </ul>
      {onRead && (
        <button type="button" className="button secondary gospel-open" onClick={onRead}>
          Ler o Evangelho
        </button>
      )}
    </li>
  )
}

function OtherMasses({ text }: { readonly text: string }) {
  return (
    <ul className="other-masses">
      {text.replace(/\.$/, '').split('. ').map((sentence) => {
        const [name, ...rest] = sentence.split(': ')
        return (
          <li key={sentence}>
            {rest.length > 0 ? (
              <>
                <strong>{name}</strong> {rest.join(': ')}
              </>
            ) : (
              sentence
            )}
          </li>
        )
      })}
    </ul>
  )
}

function HowToFind({ gospel }: { readonly gospel: string }) {
  const example = citationExample(gospel)
  if (!example) return null
  return (
    <details className="reading-help">
      <summary>Como achar na Bíblia</summary>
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
    </details>
  )
}

export function ReadingsCard({ day, onReadGospel }: { readonly day: LiturgicalDay; readonly onReadGospel: () => void }) {
  const readings = readingsFor(day)
  if (!readings) return null
  const isVigil = readings.primeira?.includes(' + ')
  return (
    <section className="panel readings-card" aria-labelledby="readings-title">
      <p className="eyebrow">Leituras da Missa</p>
      <h2 id="readings-title" className="panel-heading">O que você vai ouvir</h2>
      <ol className="reading-list">
        <Reading label={isVigil ? 'Antigo Testamento' : 'Primeira leitura'} cell={readings.primeira} />
        <Reading label={isVigil ? 'Salmos e cânticos' : 'Salmo'} cell={readings.salmo} />
        <Reading label={isVigil ? 'Epístola' : 'Segunda leitura'} cell={readings.segunda} />
        <Reading label="Evangelho" cell={readings.evangelho} onRead={onReadGospel} />
      </ol>
      {readings.nota && <OtherMasses text={readings.nota} />}
      <HowToFind gospel={readings.evangelho} />
      <p className="reading-source">Segundo o Lecionário Romano usado no Brasil. Numa festa própria, a sua paróquia pode usar outras leituras.</p>
    </section>
  )
}
