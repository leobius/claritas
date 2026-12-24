import type { LiturgicalDay } from '../../liturgy/types'
import { readingsFor } from '../../missal/lectionary'
import { readingOptions, type Citation, type ReadingOption } from '../../missal/lectionary/citation'
import { Icon } from '../ui/Icon'
import { HowToFind, OtherReadings } from './ReadingsHelp'

const PSALM = { label: 'Salmo', abbreviation: 'Sl' }

const DAY_LABELS = { primeira: '1ª leitura', salmo: PSALM.label, segunda: '2ª leitura' }
const VIGIL_LABELS = { primeira: 'Antigo Testamento', salmo: 'Salmos e cânticos', segunda: 'Epístola' }

function Place({ label, citation }: { readonly label: string; readonly citation: Citation }) {
  if (label === PSALM.label && citation.abbreviation === PSALM.abbreviation) return citation.place
  return (
    <>
      <span className="reading-book">{citation.book}</span> {citation.place}
    </>
  )
}

function Options({ label, options }: { readonly label: string; readonly options: readonly ReadingOption[] }) {
  return options.map(({ main, others }) => (
    <span key={`${main.abbreviation} ${main.place}`} className="reading-option">
      <Place label={label} citation={main} />
      {others.map((other) => (
        <small key={other}>ou {other}</small>
      ))}
    </span>
  ))
}

function Reading({ label, cell }: { readonly label: string; readonly cell?: string }) {
  const options = cell ? readingOptions(cell) : []
  if (options.length === 0) return null
  return (
    <li className="reading-row">
      <span className="reading-label">{label}</span>
      <span className="reading-options">
        <Options label={label} options={options} />
      </span>
    </li>
  )
}

function Gospel({ cell, onRead }: { readonly cell: string; readonly onRead: () => void }) {
  return (
    <li>
      <button type="button" className="gospel-open" onClick={onRead}>
        <span className="reading-options">
          <span className="reading-label">Evangelho</span>
          <Options label="Evangelho" options={readingOptions(cell)} />
        </span>
        <span className="gospel-cue">
          Ler
          <Icon name="avancar" />
        </span>
      </button>
    </li>
  )
}

export function ReadingsCard({ day, onReadGospel }: { readonly day: LiturgicalDay; readonly onReadGospel: () => void }) {
  const readings = readingsFor(day)
  if (!readings) return null
  const isVigil = readings.primeira?.includes(' + ')
  const labels = isVigil ? VIGIL_LABELS : DAY_LABELS
  return (
    <section className="panel readings-card" aria-labelledby="readings-title">
      <h2 id="readings-title">O que você vai ouvir</h2>
      {isVigil && readings.nota && <p className="readings-note">{readings.nota}</p>}
      <ol className={isVigil ? 'reading-list is-vigil' : 'reading-list'}>
        <Reading label={labels.primeira} cell={readings.primeira} />
        <Reading label={labels.salmo} cell={readings.salmo} />
        <Reading label={labels.segunda} cell={readings.segunda} />
        <Gospel cell={readings.evangelho} onRead={onReadGospel} />
      </ol>
      <div className="accordion">
        {!isVigil && readings.nota && <OtherReadings note={readings.nota} />}
        <HowToFind day={day} gospel={readings.evangelho} />
      </div>
    </section>
  )
}
