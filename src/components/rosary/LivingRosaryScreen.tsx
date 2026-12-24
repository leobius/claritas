import { useState, type FormEvent } from 'react'
import { useApp } from '../../app/context'
import { startGroup } from '../../storage/livingRosary'
import { NAME_MAX } from '../../storage/preferences'
import { PageHeader } from '../ui/PageHeader'
import { SourceText } from '../ui/SourceText'
import { MyDecade } from './MyDecade'

const SOURCE = 'Pontifícias Obras Missionárias, Rosário Vivo (roteiro de 2026). https://popf.pom.org.br/wp-content/uploads/sites/5/2026/06/Rosario_12_JJM.pdf'
const FIRST_PLACE = 1

function Story() {
  return (
    <details className="accordion-item">
      <summary>
        <span>De onde vem</span>
      </summary>
      <p className="reading">
        Em 1826, em Lyon, na França, a jovem leiga Paulina Jaricot juntou pessoas em grupos. Cada uma rezava um mistério por dia, e o grupo rezava o Rosário inteiro. O Papa Gregório XVI aprovou o Rosário Vivo em 1832, e Paulina hoje é beata.
      </p>
      <p className="reading">
        Quando alguém sai, outra pessoa assume o lugar, para a oração não parar. O próprio roteiro das Pontifícias Obras Missionárias aceita grupos por WhatsApp e por aplicativo.
      </p>
      <p className="source">
        Fonte: <SourceText source={SOURCE} />
      </p>
    </details>
  )
}

function StartGroup() {
  const { updateLivingRosary } = useApp()
  const [name, setName] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    updateLivingRosary(() => startGroup(name, FIRST_PLACE))
    window.scrollTo({ top: 0 })
  }
  return (
    <>
      <p className="question-short">Dez Ave-Marias, uns cinco minutos por dia. O resto do Rosário fica com os outros dezenove.</p>
      <form className="panel intention-form" onSubmit={submit}>
        <label className="name-field">
          <span>Nome do grupo (opcional)</span>
          <input type="text" value={name} maxLength={NAME_MAX} autoComplete="off" placeholder="Crisma, família, amigos" onChange={(event) => setName(event.target.value)} />
        </label>
        <button type="submit" className="button primary big">
          Começar um grupo
        </button>
      </form>
      <p className="path-note">Recebeu um convite? Abra o link da mensagem, ou cole em Rezar junto.</p>
    </>
  )
}

export function LivingRosaryScreen() {
  const { livingRosary } = useApp()
  const intro = livingRosary ? undefined : 'Vinte pessoas, um mistério por dia cada uma. Juntas, elas rezam o Rosário inteiro.'
  return (
    <div className="page">
      <PageHeader showBack eyebrow={livingRosary?.grupo || undefined} title="Rosário Vivo" intro={intro} />
      {livingRosary ? <MyDecade group={livingRosary} /> : <StartGroup />}
      <Story />
    </div>
  )
}
