import { useApp } from '../../app/context'
import { pathById } from '../../paths'
import { nextStep, type NextStep } from '../../paths/nextStep'
import { sceneFile } from '../../paths/sceneFile'
import { dismissStep } from '../../storage/journey'
import { Icon } from '../ui/Icon'
import { HomeRow } from './HomeRow'

const LABELS: Readonly<Record<NextStep['tipo'], string>> = {
  parado: 'Você parou aqui',
  sugestao: 'Quando quiser',
}

export function JourneyRow() {
  const { journey, updateJourney, todayKey, open } = useApp()
  const step = nextStep(journey, todayKey)
  const path = step && pathById(step.id)
  if (!step || !path) return null
  return (
    <div className="home-row-group">
      <HomeRow
        media={<img src={sceneFile(path.abertura.cena, todayKey)} alt="" />}
        label={LABELS[step.tipo]}
        title={path.titulo}
        onClick={() => open({ kind: 'caminho', id: path.id })}
        end={null}
      />
      <button type="button" className="icon-button" aria-label={`Tirar "${path.titulo}" de Hoje`} onClick={() => updateJourney(dismissStep)}>
        <Icon name="fechar" />
      </button>
    </div>
  )
}
