import type { Milestone } from '../../content/milestone'
import '../../styles/timeline.css'

export function Timeline({ milestones }: { readonly milestones: readonly Milestone[] }) {
  return (
    <ol className="timeline">
      {milestones.map(({ quando, texto }) => (
        <li key={quando}>
          <h3>{quando}</h3>
          <p>{texto}</p>
        </li>
      ))}
    </ol>
  )
}
