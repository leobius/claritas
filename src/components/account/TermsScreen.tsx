import { TERMS_INTRO, TERMS_SECTIONS } from '../../account/texts'
import { PRIVACY_URL } from '../../share/appLinks'
import { WALL_RULES } from '../../wall/texts'
import { PageHeader } from '../ui/PageHeader'

export function TermsScreen() {
  return (
    <div className="page">
      <PageHeader showBack title="Regras e privacidade" intro={TERMS_INTRO} />
      <section className="panel">
        <h2 className="panel-title">No mural</h2>
        <ul className="account-rules">
          {WALL_RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>
      {TERMS_SECTIONS.map(({ titulo, paragrafos }) => (
        <section key={titulo} className="panel">
          <h2 className="panel-title">{titulo}</h2>
          {paragrafos.map((paragraph) => (
            <p key={paragraph} className="account-term">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
      <a className="button secondary" href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
        Política de privacidade completa
        <span className="only-heard">, abre fora do aplicativo</span>
      </a>
    </div>
  )
}
