import { useState } from 'react'
import { useApp } from '../../app/context'
import type { DoorList } from '../../navigation/routes'
import { FIRST_SITUATIONS, FIRST_TRAITS } from '../../saints/encontros/doors'
import { Segmented } from '../ui/Segmented'
import { DOOR_LISTS } from './doorLists'
import { DoorTiles } from './DoorTiles'

export function DoorsBlock() {
  const { open } = useApp()
  const [list, setList] = useState<DoorList>('vivi')
  const ids = list === 'vivi' ? FIRST_SITUATIONS : FIRST_TRAITS
  if (FIRST_SITUATIONS.length === 0) return null
  return (
    <section className="saints-block" aria-labelledby="doors-title">
      <h2 id="doors-title">Alguém como você</h2>
      <Segmented label="Procurar por" options={DOOR_LISTS} value={list} onChange={setList} />
      <DoorTiles ids={ids} />
      <button type="button" className="button secondary" onClick={() => open({ kind: 'portas', id: list })}>
        Ver outras
      </button>
    </section>
  )
}
