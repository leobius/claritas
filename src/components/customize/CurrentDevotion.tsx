import { useApp } from '../../app/context'
import { devotionById } from '../../content/devotions'
import { Icon } from '../ui/Icon'

export function CurrentDevotion() {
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
