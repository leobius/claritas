import type { ReactNode } from 'react'

interface Props {
  readonly title: string
  readonly value?: string
  readonly isOpen?: boolean
  readonly children: ReactNode
}

export function AccountLine({ title, value, isOpen, children }: Props) {
  return (
    <details className="account-line" open={isOpen || undefined}>
      <summary>
        <span>
          <strong>{title}</strong>
          {value && <small role="status">{value}</small>}
        </span>
      </summary>
      <div className="account-line-body">{children}</div>
    </details>
  )
}
