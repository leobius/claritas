interface Props {
  readonly title: string
  readonly intro: string
  readonly items: readonly string[]
}

export function ComingSoon({ title, intro, items }: Props) {
  return (
    <section className="section-screen">
      <h1>{title}</h1>
      <p className="section-intro">{intro}</p>
      <p className="coming-label">Em preparação</p>
      <ul className="coming-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
