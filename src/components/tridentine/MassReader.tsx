import { useState } from 'react'
import { useApp } from '../../app/context'
import { useKeepAwake } from '../../app/presence'
import { useReadingPlace } from '../../app/useReadingPlace'
import { focusOf, lightOf } from '../../content/artLight'
import type { MassPart } from '../../missal/types'
import { DIALOGUES } from '../../tridentine/dialogos'
import { TRIDENTINE_PARTS } from '../../tridentine/missa'
import { riteAt, RITES } from '../../tridentine/rites'
import { ExplainedText } from '../glossary/ExplainedText'
import { ImmersiveFrame } from '../immersive/ImmersiveFrame'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { Dialogue } from './Dialogue'
import '../../styles/tridentine.css'

const TOTAL = TRIDENTINE_PARTS.length

function StayAwake() {
  useKeepAwake(false)
  return null
}

function PartsSheet({ index, onPick, onClose }: { readonly index: number; readonly onPick: (index: number) => void; readonly onClose: () => void }) {
  return (
    <Sheet title="Ir para" onClose={onClose}>
      {RITES.map(({ nome, partes, primeira }) => (
        <section key={nome} className="mass-jump">
          <h3>{nome}</h3>
          <ol>
            {partes.map((part, offset) => (
              <li key={part.id}>
                <button type="button" aria-current={primeira + offset === index ? 'step' : undefined} onClick={() => onPick(primeira + offset)}>
                  {part.nome}
                </button>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </Sheet>
  )
}

function RiteProgress({ index }: { readonly index: number }) {
  return (
    <div className="mass-progress" role="img" aria-label={`Parte ${index + 1} de ${TOTAL}`}>
      {RITES.map(({ nome, primeira, partes }) => (
        <span key={nome} style={{ flexGrow: partes.length }}>
          <i style={{ width: `${Math.min(1, Math.max(0, (index + 1 - primeira) / partes.length)) * 100}%` }} />
        </span>
      ))}
    </div>
  )
}

function Part({ part, rite }: { readonly part: MassPart; readonly rite: string }) {
  const speeches = DIALOGUES[part.id]
  return (
    <>
      <p className="immersive-label">{rite}</p>
      <h2 className="immersive-title">{part.nome}</h2>
      <p className={`posture is-large posture-${part.postura.replace(/\s/g, '-')}`}>{part.postura}</p>
      <p className="mass-what">
        <ExplainedText text={part.oQueAcontece} />
      </p>
      {speeches && <Dialogue speeches={speeches} />}
    </>
  )
}

export function MassReader() {
  const { back } = useApp()
  const { index, isResumed, goTo, leave } = useReadingPlace('missa', 'tridentina', TOTAL)
  const [isChoosing, setChoosing] = useState(false)
  const rite = riteAt(index)
  const isLast = index === TOTAL - 1
  const finish = () => {
    leave()
    back()
  }
  const pick = (next: number) => {
    setChoosing(false)
    goTo(next)
  }
  return (
    <>
      <StayAwake key={index} />
      <ImmersiveFrame
        label="Acompanhar a Missa tridentina"
        index={index}
        total={TOTAL}
        compactArt
        light={lightOf(rite.arte)}
        art={<img key={rite.nome} className="mass-art" src={rite.arte.arquivo} alt="" style={{ objectPosition: focusOf(rite.arte) }} />}
        progress={<RiteProgress index={index} />}
        tool={
          <button type="button" className="glass-button" aria-label="Todas as partes" onClick={() => setChoosing(true)}>
            <Icon name="menu" />
          </button>
        }
        next={isLast ? { label: 'Deo gratias', onClick: finish } : { label: 'Próxima parte', onClick: () => goTo(index + 1) }}
        extra={
          isResumed && (
            <button type="button" className="button secondary small" onClick={() => goTo(0)}>
              Voltar ao começo da Santa Missa
            </button>
          )
        }
        onBack={index > 0 ? () => goTo(index - 1) : undefined}
        onClose={back}
      >
        <Part part={TRIDENTINE_PARTS[index]} rite={rite.nome} />
      </ImmersiveFrame>
      {isChoosing && <PartsSheet index={index} onPick={pick} onClose={() => setChoosing(false)} />}
    </>
  )
}
