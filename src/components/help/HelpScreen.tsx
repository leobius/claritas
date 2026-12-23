import { HELP_LINES } from '../../help'
import { PageHeader } from '../ui/PageHeader'
import { HelpButtons } from './HelpButtons'

const ALL = HELP_LINES.map((line) => line.id)

export function HelpScreen() {
  return (
    <div className="page">
      <PageHeader showBack title="Preciso de ajuda" intro="Você não precisa aguentar sem ninguém. Pedir ajuda é um ato de coragem." />
      <HelpButtons ids={ALL} />
      <section className="panel">
        <h2 className="panel-title">Perto de você</h2>
        <p className="reading">Conte a um adulto em quem você confia: alguém da família, da escola, do posto de saúde ou da paróquia. Se a primeira pessoa não ouvir, conte a outra.</p>
      </section>
      <section className="panel">
        <h2 className="panel-title">E Deus?</h2>
        <p className="reading">Deus está com você, também agora. Rezar e procurar ajuda andam juntos: um não tira o lugar do outro.</p>
      </section>
    </div>
  )
}
