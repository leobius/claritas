import { useApp } from '../app/context'
import { IMAGES } from '../content/images'
import { SAINTS } from '../saints'
import { Icon } from './ui/Icon'
import { PageHeader } from './ui/PageHeader'

export function SaintsList() {
  const { open } = useApp()
  return (
    <div className="page">
      <PageHeader
        showBack
        eyebrow="A nuvem de testemunhas"
        title="Santos"
        intro="A vida dos santos, os milagres e os sinais que a tradição guardou, contados a partir das fontes mais antigas."
      />
      <ul className="list">
        {SAINTS.map((saint) => {
          const art = IMAGES[saint.id]
          return (
            <li key={saint.id}>
              <button type="button" className="list-item with-arrow" onClick={() => open({ kind: 'santo', id: saint.id })}>
                {art && <img className="list-thumb" src={art.arquivo} alt="" />}
                <span>
                  <strong>{saint.nome}</strong>
                  <small>{saint.dataFesta} · {saint.subtitulo}</small>
                </span>
                <Icon name="avancar" />
              </button>
            </li>
          )
        })}
      </ul>
      <p className="page-footnote">Novas páginas de santos chegam mês a mês, começando por dezembro e janeiro.</p>
    </div>
  )
}
