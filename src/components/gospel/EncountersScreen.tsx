import { GOSPEL_ENCOUNTERS } from '../../gospel'
import { PageHeader } from '../ui/PageHeader'
import { GospelRow } from './GospelRow'

export function EncountersScreen() {
  return (
    <div className="page">
      <PageHeader showBack title="Jesus olhou para eles" intro="Gente comum que encontrou Jesus no caminho. Está tudo nos Evangelhos." />
      <ul className="saint-rows">
        {GOSPEL_ENCOUNTERS.map((encounter) => (
          <GospelRow key={encounter.id} encounter={encounter} />
        ))}
      </ul>
    </div>
  )
}
