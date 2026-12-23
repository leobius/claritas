import { useState } from 'react'
import type { DoorList } from '../../navigation/routes'
import { PUBLISHED_SITUATIONS } from '../../saints/encontros'
import { TRAIT_IDS } from '../../saints/encontros/types'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'
import { DOOR_LISTS } from './doorLists'
import { DoorTiles } from './DoorTiles'

export function DoorsScreen({ start }: { readonly start: DoorList }) {
  const [list, setList] = useState<DoorList>(start)
  return (
    <div className="page">
      <PageHeader showBack title="Alguém como você" intro="Toque na frase que poderia ser sua." />
      <Segmented label="Procurar por" options={DOOR_LISTS} value={list} onChange={setList} />
      <DoorTiles ids={list === 'vivi' ? PUBLISHED_SITUATIONS : TRAIT_IDS} />
    </div>
  )
}
