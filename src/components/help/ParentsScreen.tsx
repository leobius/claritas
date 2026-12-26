import { useCloud } from '../../cloud/client'
import { PARENTS_INTRO, parentsSections } from '../../content/parents'
import { PRIVACY_URL } from '../../share/appLinks'
import { PageHeader } from '../ui/PageHeader'

export function ParentsScreen() {
  const { session } = useCloud()
  return (
    <div className="page">
      <PageHeader showBack title="Para pais e responsáveis" intro={PARENTS_INTRO} />
      {parentsSections(session.status !== 'desligada').map((section) => (
        <section key={section.titulo} className="panel">
          <h2 className="panel-title">{section.titulo}</h2>
          {section.paragrafos.map((paragraph) => (
            <p key={paragraph} className="reading">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
      <a className="button secondary" href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
        Política de privacidade
        <span className="only-heard">, abre fora do aplicativo</span>
      </a>
    </div>
  )
}
