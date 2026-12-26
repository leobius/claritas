import { useApp } from '../../app/context'
import { fromIsoKey } from '../../liturgy/dates'
import { ABOUT_ROSARY, mysteriesForWeekday, ROSARY_SOURCES, ROSARY_STEPS } from '../../prayers'
import { FoldItem } from '../missal/FoldItem'
import { PageHeader } from '../ui/PageHeader'
import { Sources } from '../ui/Sources'
import { StartRosary } from './StartRosary'
import { WholeRosary } from './WholeRosary'

export function RosaryScreen() {
  const { todayKey } = useApp()
  const date = fromIsoKey(todayKey)
  const today = mysteriesForWeekday(date.getUTCDay())
  return (
    <div className="page">
      <PageHeader showBack eyebrow="Com Nossa Senhora" title="Terço e Rosário" intro="Cinquenta Ave-Marias meditando a vida de Jesus com os olhos de Maria. Cada dia da semana tem os seus mistérios." />
      {today && <StartRosary set={today} mystery={date.getUTCDate() % today.misterios.length} />}
      <WholeRosary todayId={today?.id} />
      <div className="mystery-sets">
        <FoldItem title="Como rezar, passo a passo">
          <ol className="steps">
            {ROSARY_STEPS.map((step) => (
              <li key={step.slice(0, 40)}>{step}</li>
            ))}
          </ol>
        </FoldItem>
        <FoldItem title="De onde vem o Rosário">
          {ABOUT_ROSARY.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="reading">
              {paragraph}
            </p>
          ))}
          <Sources sources={ROSARY_SOURCES} />
        </FoldItem>
      </div>
    </div>
  )
}
