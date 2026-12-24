import { useEffect, useState } from 'react'
import { canPlaceDay, placeDay } from '../../widget/homeScreen'

export function HomeScreenPanel() {
  const [possible, setPossible] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let isOpen = true
    void canPlaceDay().then((answer) => isOpen && setPossible(answer))
    return () => {
      isOpen = false
    }
  }, [])
  if (!possible) return null
  const place = async () => setFailed(!(await placeDay()))
  return (
    <section className="panel">
      <h2 className="panel-title">Tela inicial do celular</h2>
      <p className="panel-intro">O santo, a pintura e a cor de cada dia, sem abrir o app.</p>
      <div className="panel-actions">
        <button type="button" className="button secondary small" onClick={() => void place()}>
          Colocar na tela inicial
        </button>
      </div>
      <p className="summary-note" role="status">
        {failed && 'O celular não abriu o pedido. Segure o dedo na tela inicial, toque em Widgets e procure Claritas.'}
      </p>
    </section>
  )
}
