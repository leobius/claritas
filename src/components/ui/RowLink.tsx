export function RowLink({ title, detail, onClick }: { readonly title: string; readonly detail?: string; readonly onClick: () => void }) {
  return (
    <button type="button" className="row-link" onClick={onClick}>
      <span>
        <strong>{title}</strong>
        {detail && <small>{detail}</small>}
      </span>
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 5l7 7-7 7" fill="none" />
      </svg>
    </button>
  )
}
