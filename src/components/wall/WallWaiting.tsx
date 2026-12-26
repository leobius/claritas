const WAITING_ROWS = [0, 1, 2]

export function WallWaiting() {
  return (
    <div className="wall-waiting" aria-busy="true">
      <span className="only-heard" role="status">
        Abrindo o mural
      </span>
      {WAITING_ROWS.map((row) => (
        <i key={row} />
      ))}
    </div>
  )
}
