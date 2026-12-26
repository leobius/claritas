import { useApp } from '../../app/context'
import { APP_VERSION } from '../../app/version'
import { ABOUT_TEXT, PLAY_STORE_URL, PRIVACY_URL } from '../../share/appLinks'
import { AccountRow } from '../account/AccountRow'
import { PageHeader } from '../ui/PageHeader'
import { CurrentDevotion } from './CurrentDevotion'
import { BackupPanel } from './BackupPanel'
import { ErasePanel } from './ErasePanel'
import { HomeScreenPanel } from './HomeScreenPanel'
import { NameField } from './NameField'
import { TextSizeField } from './TextSizeField'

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
        <p className="path-note">Versão {APP_VERSION}</p>
      </section>
    </div>
  )
}
