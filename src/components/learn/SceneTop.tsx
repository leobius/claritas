interface Props {
  readonly label: string
  readonly index: number
  readonly sizes: readonly number[]
}

interface Segment {
  readonly from: number
  readonly size: number
}

const segmentsOf = (sizes: readonly number[]): readonly Segment[] =>
  sizes.map((size, i) => ({ size, from: sizes.slice(0, i).reduce((sum, value) => sum + value, 0) }))

function filledShare({ from, size }: Segment, index: number): number {
  return Math.max(0, Math.min(1, (index + 1 - from) / size))
}

export function SceneTop({ label, index, sizes }: Props) {
  const total = sizes.reduce((sum, size) => sum + size, 0)
  return (
    <>
      <span className="rite-progress" aria-hidden="true">
        {segmentsOf(sizes).map((segment) => (
          <i key={segment.from} style={{ flexGrow: segment.size }}>
            <b style={{ width: `${filledShare(segment, index) * 100}%` }} />
          </i>
        ))}
      </span>
      <span className="scene-rite">
        {label}
        <small>
          {index + 1} de {total}
        </small>
      </span>
    </>
  )
}
