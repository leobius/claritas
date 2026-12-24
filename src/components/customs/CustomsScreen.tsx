import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { CHAPTERS } from '../../customs'
import { customsOfSeason } from '../../customs/season'
import { PageHeader } from '../ui/PageHeader'
import { CustomRow } from './CustomRow'
import { CustomShelf } from './CustomShelf'

export function CustomsScreen() {
  const { todayKey } = useApp()
  const now = useMemo(() => customsOfSeason(todayKey), [todayKey])
  return (
    <div className="page">
      <PageHeader showBack title="Costumes e tradições" intro="A bênção ao sair de casa, o terço em família, a fogueira de São João. Nossos avós viviam a fé assim, e queremos que isso volte a ser vivido. Aqui está o que cada costume é, de onde vem e como fazer." />
      {now.length > 0 && (
        <section className="saints-block">
          <h2>Nesta época</h2>
          <CustomShelf customs={now} />
        </section>
      )}
      {CHAPTERS.map(({ id, titulo, costumes }) => (
        <section key={id} className="saints-block">
          <h2>{titulo}</h2>
          <ul className="custom-rows">
            {costumes.map((custom) => (
              <CustomRow key={custom.id} custom={custom} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
