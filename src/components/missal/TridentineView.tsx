import { fromIsoKey } from '../../liturgy/dates'
import { day1962 } from '../../tridentine/calendar1962'
import { TRIDENTINE_GUIDE, TRIDENTINE_SOURCES } from '../../tridentine/guia'
import { TRIDENTINE_PARTS } from '../../tridentine/missa'
import { ColorLine } from './ColorLine'
import { FoldItem } from './FoldItem'
import { MassSteps } from './MassSteps'

const POSTURES_NOTE =
  'As posturas indicadas são as mais comuns na Missa rezada. Na cantada e na solene se fica de pé por mais tempo, e os costumes variam de um lugar para outro: na dúvida, faça como a comunidade.'

function Today1962({ dateKey }: { readonly dateKey: string }) {
  const day = day1962(fromIsoKey(dateKey))
  return (
    <section className="day-summary" aria-labelledby="day-1962-title">
      <p className="eyebrow">No calendário de 1962</p>
      <h2 id="day-1962-title">{day.titulo ?? day.tempo}</h2>
      <ColorLine color={day.cor} details={day.titulo ? [day.tempo] : []} />
      {day.notas.map((note) => (
        <p key={note}>{note}</p>
      ))}
      <p>A cor é a do tempo; numa festa de santo pode ser outra.</p>
    </section>
  )
}

export function TridentineView({ dateKey }: { readonly dateKey: string }) {
  return (
    <>
      <Today1962 dateKey={dateKey} />
      <section className="panel" aria-labelledby="tridentine-guide-title">
        <h2 id="tridentine-guide-title" className="panel-title">Conhecer a Missa tridentina</h2>
        <div className="accordion">
          {TRIDENTINE_GUIDE.map((section) => (
            <FoldItem key={section.id} title={section.titulo}>
              {section.paragrafos.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="reading">{paragraph}</p>
              ))}
            </FoldItem>
          ))}
          <FoldItem title="Fontes">
            <p>{TRIDENTINE_SOURCES}</p>
          </FoldItem>
        </div>
      </section>
      <MassSteps parts={TRIDENTINE_PARTS} title="Parte por parte">
        <FoldItem title="Sobre as posturas">
          <p>{POSTURES_NOTE}</p>
        </FoldItem>
      </MassSteps>
    </>
  )
}
