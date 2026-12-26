import { use } from 'react'
import { useApp } from '../../app/context'
import { useReadingPlace } from '../../app/useReadingPlace'
import { lightOf, paintingOf } from '../../content/artLight'
import type { Page } from '../../navigation/routes'
import { novenaOfSaint } from '../../novenas'
import { saintById } from '../../saints'
import { coverOf, loadStories } from '../../saints/encontros'
import { prayInvite, quoteLabel } from '../../saints/encontros/address'
import type { EncounterCover, EncounterStory } from '../../saints/encontros/types'
import type { Saint } from '../../saints/types'
import { shareSaint } from '../../share/shareCard'
import { Icon } from '../ui/Icon'
import { ImmersiveFrame } from '../immersive/ImmersiveFrame'
import { NovenaLink } from '../novenas/NovenaLink'
import { SaintArt } from '../saints/SaintArt'
import { TieCard } from '../saints/TieCard'
import { storySteps, type StoryStep } from './storySteps'

const ZOOM_STEP = 0.045
const HEADROOM = 14

interface StepProps {
  readonly saintId: string
  readonly step: StoryStep
  readonly cover: EncounterCover
  readonly story: EncounterStory
  readonly onFollow: (page: Page) => void
}

function Step({ saintId, step, cover, story, onFollow }: StepProps) {
  if (step.tipo === 'cena') {
    return (
      <>
        <p className="immersive-label">{step.cena.rotulo}</p>
        <p className="immersive-reading">{step.cena.texto}</p>
      </>
    )
  }
  if (step.tipo === 'frase') {
    return (
      <>
        <p className="immersive-label">{quoteLabel(cover.trato)}</p>
        <blockquote className="immersive-quote">{step.frase.texto}</blockquote>
        <p className="immersive-source">{step.frase.fonte}</p>
      </>
    )
  }
  if (step.tipo === 'oracao') {
    return (
      <>
        <p className="immersive-label">{prayInvite(cover.trato)}</p>
        <p className="immersive-reading is-prayer">{step.oracao}</p>
      </>
    )
  }
  const novena = novenaOfSaint(saintId)
  return (
    <>
      <p className="immersive-label">Para levar com você</p>
      <p className="immersive-reading">{story.gesto}</p>
      {novena && <NovenaLink novena={novena} onOpen={() => onFollow({ kind: 'oracao', id: novena.id })} />}
      {story.laco && <TieCard tie={story.laco} onOpen={(id) => onFollow({ kind: 'santo', id })} />}
    </>
  )
}

interface Props {
  readonly saint: Saint
  readonly cover: EncounterCover
}

function Encounter({ saint, cover }: Props) {
  const { back, meet, replace } = useApp()
  const story = use(loadStories()).get(saint.id)
  if (!story) throw new Error(`Sem história para ${saint.id}`)
  const steps = storySteps(saint, story)
  const { index, goTo, leave: forget } = useReadingPlace('encontro', saint.id, steps.length)
  const step = steps[index] ?? steps[0]
  const isLast = index === steps.length - 1
  const finish = (leave: () => void) => () => {
    meet(saint.id)
    forget()
    leave()
  }
  return (
    <ImmersiveFrame
      label={`A história de ${saint.nome}`}
      index={index}
      total={steps.length}
      light={lightOf(paintingOf(saint))}
      compactArt={step.tipo === 'oracao' || step.tipo === 'fim'}
      art={
        <div className="immersive-zoom" style={{ transform: `scale(${1 + index * ZOOM_STEP})` }}>
          <SaintArt saint={saint} headroom={HEADROOM} />
        </div>
      }
      onClose={back}
      onBack={index > 0 ? () => goTo(index - 1) : undefined}
      extra={
        isLast && (
          <button type="button" className="button secondary big" onClick={() => void shareSaint(saint, cover)}>
            <Icon name="compartilhar" />
            Mandar para alguém
          </button>
        )
      }
      next={isLast ? { label: 'Ler a vida inteira', onClick: finish(() => replace({ kind: 'santo', id: saint.id })) } : { label: 'Continuar', onClick: () => goTo(index + 1) }}
    >
      <Step saintId={saint.id} step={step} cover={cover} story={story} onFollow={(page) => finish(() => replace(page))()} />
    </ImmersiveFrame>
  )
}

export function EncounterScreen({ id }: { readonly id: string }) {
  const saint = saintById(id)
  const cover = coverOf(id)
  if (!saint || !cover) throw new Error(`Santo sem capa: ${id}`)
  return <Encounter saint={saint} cover={cover} />
}
