import { useState } from 'react'
import { useApp } from '../../app/context'
import { imagesWith, SACRED_IMAGES, SIGN_GROUPS, signsStillPossible } from '../../iconography'
import type { SacredImage, SignGroup } from '../../iconography/types'
import { saintById } from '../../saints'
import { SaintFace } from '../saints/SaintFace'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'

const COMMON = SACRED_IMAGES.filter((image) => image.comum)

function ImageCard({ image }: { readonly image: SacredImage }) {
  const { open } = useApp()
  const saint = image.saintId ? saintById(image.saintId) : undefined
  return (
    <li className="image-card">
      <span className="image-card-head">
        {saint ? <SaintFace saint={saint} /> : <span className="saint-face"><Icon name="cruz" /></span>}
        <strong>{image.nome}</strong>
      </span>
      <p>{image.comoE}</p>
      <p>
        <b>Por quê?</b> {image.porque}
      </p>
      {saint && (
        <button type="button" className="button secondary" onClick={() => open({ kind: 'santo', id: saint.id })}>
          Conhecer a vida
        </button>
      )}
    </li>
  )
}

export function ImagesScreen() {
  const [wanted, setWanted] = useState<SignGroup>('pessoa')
  const [chosen, setChosen] = useState<readonly string[]>([])
  const found = chosen.length > 0 ? imagesWith(chosen) : COMMON
  const possible = signsStillPossible(chosen)
  const groups = SIGN_GROUPS.filter(({ id }) => possible.some((sign) => sign.grupo === id))
  const group = groups.find(({ id }) => id === wanted)?.id ?? groups[0].id
  const toggle = (id: string) => setChosen((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  return (
    <div className="page images-page">
      <PageHeader showBack title="Que imagem é esta?" intro="Está diante de uma imagem na Igreja, ou em casa? Marque o que você vê nela." />
      <Segmented label="Onde olhar" options={groups} value={group} onChange={setWanted} />
      <div className="sign-cloud" role="group" aria-label="O que aparece na imagem">
        {possible.filter((sign) => sign.grupo === group || chosen.includes(sign.id)).map((sign) => (
          <button key={sign.id} type="button" className="filter-chip" aria-pressed={chosen.includes(sign.id)} onClick={() => toggle(sign.id)}>
            {sign.rotulo}
          </button>
        ))}
      </div>
      {chosen.length > 0 && (
        <button type="button" className="button secondary" onClick={() => setChosen([])}>
          Começar de novo
        </button>
      )}
      <p className="only-heard" role="status">
        {chosen.length > 0 && (found.length === 1 ? '1 imagem possível' : `${found.length} imagens possíveis`)}
      </p>
      <section className="saints-block">
        <h2>{chosen.length > 0 ? 'Pode ser' : 'As mais comuns no Brasil'}</h2>
        <ul className="image-cards">
          {found.map((image) => (
            <ImageCard key={image.id} image={image} />
          ))}
        </ul>
      </section>
    </div>
  )
}
