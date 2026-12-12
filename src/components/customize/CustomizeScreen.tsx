import { useApp } from '../../app/context'
import { devotionById } from '../../content/devotions'
import { PageHeader } from '../ui/PageHeader'
import { DevotionPicker } from './DevotionPicker'
import { NameField } from './NameField'
import { WidgetSettings } from './WidgetSettings'

export function CustomizeScreen() {
  const { prefs, showOnboarding } = useApp()
  const devotion = devotionById(prefs.devotionId)
  return (
    <div className="page">
      <PageHeader showBack eyebrow="Sua página Hoje" title="Personalizar" intro="Escolha o que aparece abaixo do destaque do dia e em que ordem." />
      <section className="panel">
        <h2 className="panel-title">Cartões da página Hoje</h2>
        <WidgetSettings />
      </section>
      <section className="panel">
        <h2 className="panel-title">Meu santo de devoção</h2>
        <p className="panel-intro">{devotion ? `Escolhido: ${devotion.nome}.` : 'Toque numa pintura para escolher.'}</p>
        <DevotionPicker />
      </section>
      <section className="panel">
        <h2 className="panel-title">Seu nome</h2>
        <NameField />
      </section>
      <section className="panel center">
        <h2 className="panel-title">Apresentação</h2>
        <p className="panel-intro">Rever as telas que explicam o app.</p>
        <button type="button" className="button secondary" onClick={showOnboarding}>
          Ver apresentação de novo
        </button>
      </section>
    </div>
  )
}
