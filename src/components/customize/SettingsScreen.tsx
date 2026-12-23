import { useApp } from '../../app/context'
import { devotionById } from '../../content/devotions'
import { ABOUT_TEXT, PLAY_STORE_URL, PRIVACY_URL } from '../../share/appLinks'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { BackupPanel } from './BackupPanel'
import { ErasePanel } from './ErasePanel'
import { DevotionPicker } from './DevotionPicker'
import { NameField } from './NameField'
import { TextSizeField } from './TextSizeField'
import { WidgetSettings } from './WidgetSettings'

function CurrentDevotion() {
  const { prefs } = useApp()
  const devotion = devotionById(prefs.devotionId)
  return (
    <div className="current-devotion">
      <span className="devotion-thumb">
        {devotion?.arte ? <img src={devotion.arte.arquivo} alt="" style={{ objectPosition: devotion.arte.posicao }} /> : <Icon name="santos" />}
      </span>
      <span>
        <strong>{devotion ? devotion.nome : 'Nenhum escolhido'}</strong>
        <small>{devotion ? `Festa em ${devotion.dataFesta}` : 'Escolha com calma. É um amigo para a vida.'}</small>
      </span>
    </div>
  )
}

export function SettingsScreen() {
  const { prefs, open, showOnboarding, replayTours } = useApp()
  return (
    <div className="page">
      <PageHeader showBack eyebrow="Perfil e preferências" title="Ajustes" />
      <section className="panel">
        <h2 className="panel-title">Seu nome</h2>
        <NameField />
      </section>
      <section className="panel">
        <h2 className="panel-title">Tamanho da letra</h2>
        <TextSizeField />
      </section>
      <section className="panel">
        <h2 className="panel-title">Santo de devoção</h2>
        <CurrentDevotion />
        <details className="devotion-change" open={!prefs.devotionId}>
          <summary className="button secondary small">{prefs.devotionId ? 'Escolher outro santo de devoção' : 'Escolher o santo de devoção'}</summary>
          <DevotionPicker />
        </details>
      </section>
      <section className="panel">
        <h2 className="panel-title">Página Hoje</h2>
        <p className="panel-intro">Ela já vem com o essencial. Se quiser mais, ligue um cartão: ele aparece no fim da página, na ordem que você escolher.</p>
        <WidgetSettings />
      </section>
      <BackupPanel />
      <section className="panel center">
        <h2 className="panel-title">Conhecer o app</h2>
        <button type="button" className="button secondary" onClick={showOnboarding}>
          Ver a entrada de novo
        </button>
        <button type="button" className="button secondary" onClick={replayTours}>
          Rever o tutorial das telas
        </button>
      </section>
      <ErasePanel />
      <section className="panel about">
        <h2 className="panel-title">Sobre</h2>
        {ABOUT_TEXT.map((paragraph) => (
          <p key={paragraph.slice(0, 30)} className="card-text">{paragraph}</p>
        ))}
        <div className="about-links">
          <button type="button" className="button secondary small" onClick={() => open({ kind: 'pais' })}>
            Para pais e responsáveis
          </button>
          <a className="button secondary small" href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
            Política de privacidade
          </a>
          <a className="button secondary small" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            Claritas na Google Play
          </a>
        </div>
      </section>
    </div>
  )
}
