import { useApp } from '../../app/context'
import type { CustomText } from '../../customs/types'
import { CustomThumb } from './CustomRow'

export function CustomShelf({ customs }: { readonly customs: readonly CustomText[] }) {
  const { open } = useApp()
  return (
    <ul className="path-shelf custom-shelf">
      {customs.map(({ id, nome }) => (
        <li key={id}>
          <button type="button" className="path-card" onClick={() => open({ kind: 'costume', id })}>
            <CustomThumb id={id} />
            <strong>{nome}</strong>
          </button>
        </li>
      ))}
    </ul>
  )
}
