import { useApp } from '../../app/context'
import { ABOUT_TEXT, PLAY_STORE_URL, PRIVACY_URL } from '../../share/appLinks'
import { AccountRow } from '../account/AccountRow'
import { PageHeader } from '../ui/PageHeader'
import { CurrentDevotion } from './CurrentDevotion'
import { BackupPanel } from './BackupPanel'
import { ErasePanel } from './ErasePanel'
import { HomeScreenPanel } from './HomeScreenPanel'
import { NameField } from './NameField'
import { TextSizeField } from './TextSizeField'
import { WidgetSettings } from './WidgetSettings'

export function SettingsScreen() {
  const { prefs, open, showOnboarding, replayTours } = useApp()
  return (
    <div className="page">
      <PageHeader showBack eyebrow="Perfil e preferências" title="Ajustes" />
      <AccountRow />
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
        <button type="button" className="button secondary small" onClick={() => open({ kind: 'devocao' })}>
          {prefs.devotionId ? 'Trocar o santo de devoção' : 'Escolher o santo de devoção'}
        </button>
      </section>
      <section className="panel">
        <h2 className="panel-title">Página Hoje</h2>
        <p className="panel-intro">Ela já vem com o essencial. Se quiser mais, ligue um cartão: ele aparece no fim da página, na ordem que você escolher.</p>
        <WidgetSettings />
      </section>
      <HomeScreenPanel />
      <BackupPanel />
      <section className="panel">
        <h2 className="panel-title">Conhecer o app</h2>
        <div className="panel-actions">
          <button type="button" className="button secondary small" onClick={showOnboarding}>
            Ver a entrada de novo
          </button>
          <button type="button" className="button secondary small" onClick={replayTours}>
            Rever o tutorial das telas
          </button>
        </div>
      </section>
      <ErasePanel />
      <section className="panel about">
        <h2 className="panel-title">Sobre</h2>
        {ABOUT_TEXT.map((paragraph) => (
          <p key={paragraph.slice(0, 30)} className="card-text">{paragraph}</p>
        ))}
        <div className="panel-actions">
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
