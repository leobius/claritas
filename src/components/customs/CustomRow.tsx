import { useApp } from '../../app/context'
import { customArt, customFocus } from '../../customs/art'
import type { CustomText } from '../../customs/types'
import { Icon } from '../ui/Icon'

export function CustomThumb({ id }: { readonly id: string }) {
  const art = customArt(id)
  return (
    <span className="custom-thumb">
      {art ? <img src={art.arquivo} alt="" loading="lazy" decoding="async" style={{ objectPosition: customFocus(art) }} /> : <Icon name="cruz" />}
    </span>
  )
}

export function CustomRow({ custom }: { readonly custom: CustomText }) {
  const { open } = useApp()
  return (
    <li>
      <button type="button" className="custom-row" onClick={() => open({ kind: 'costume', id: custom.id })}>
        <CustomThumb id={custom.id} />
        <span>
          <strong>{custom.nome}</strong>
          <small>{custom.quando}</small>
        </span>
      </button>
    </li>
  )
}
