import { fromIsoKey } from '../../liturgy/dates'
import { day1962 } from '../../tridentine/calendar1962'
import { TRIDENTINE_GUIDE, TRIDENTINE_SOURCES } from '../../tridentine/guia'
import { TRIDENTINE_PARTS } from '../../tridentine/missa'
import { ColorChip } from '../ui/ColorChip'
import { MassSteps } from './MassSteps'

const POSTURES_NOTE =
  'As posturas indicadas são as mais comuns na Missa rezada. Na cantada e na solene se fica de pé por mais tempo, e os costumes variam de um lugar para outro: na dúvida, faça como a comunidade.'

function Today1962({ dateKey }: { readonly dateKey: string }) {
  const day = day1962(fromIsoKey(dateKey))
  return (
    <section className="panel day-summary" aria-labelledby="day-1962-title">
      <p className="eyebrow">No calendário de 1962</p>
      <h2 id="day-1962-title" className="summary-title">{day.titulo ?? day.tempo}</h2>
      {day.titulo && <p className="summary-rank">{day.tempo}</p>}
      <div className="chip-row center">
        <ColorChip color={day.cor} />
      </div>
      {day.notas.map((note) => (
        <p key={note} className="summary-note">{note}</p>
      ))}
      <p className="summary-note">A cor é a do tempo; numa festa de santo pode ser outra.</p>
    </section>
  )
}

export function TridentineView({ dateKey }: { readonly dateKey: string }) {
  return (
    <>
      <Today1962 dateKey={dateKey} />
      <section className="panel" aria-labelledby="tridentine-guide-title">
        <p className="eyebrow">Missal Romano de 1962</p>
        <h2 id="tridentine-guide-title" className="panel-heading">A Missa tridentina</h2>
        <div className="accordion">
          {TRIDENTINE_GUIDE.map((section) => (
            <details key={section.id} className="accordion-item">
              <summary>
                <span>{section.titulo}</span>
              </summary>
              {section.paragrafos.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="reading">{paragraph}</p>
              ))}
            </details>
          ))}
        </div>
      </section>
      <MassSteps parts={TRIDENTINE_PARTS} title="A Missa tridentina, parte por parte" intro={POSTURES_NOTE} />
      <p className="source">Fontes: {TRIDENTINE_SOURCES}</p>
    </>
  )
}
