import { SAINTS } from '../saints'

export function SaintsList({ onOpen }: { onOpen: (saintId: string) => void }) {
  return (
    <section className="section-screen">
      <h1>Santos</h1>
      <p className="section-intro">
        A vida dos santos, os milagres e os sinais que a tradição guardou, contados a partir das fontes mais antigas.
      </p>
      <ul className="saint-list">
        {SAINTS.map((saint) => (
          <li key={saint.id}>
            <button type="button" className="saint-list-item" onClick={() => onOpen(saint.id)}>
              <span className="saint-list-name">{saint.nome}</span>
              <span className="saint-list-meta">
                {saint.dataFesta} · {saint.subtitulo}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
