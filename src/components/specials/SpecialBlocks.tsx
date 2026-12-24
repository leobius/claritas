import { useApp } from '../../app/context'
import { CAROLS } from '../../chants/carols'
import { spokenTexts } from '../../prayers/spoken'
import { recordedClip, specialGuidedPrayer, type ActiveSpecial } from '../../specials'
import type { SpecialBlock } from '../../specials/types'
import { SingAlong } from '../chants/SingAlong'
import { SongButton } from '../chants/SongButton'
import { SongCredit } from '../chants/SongCredit'
import { RowLink } from '../home/WidgetFrame'
import { SpokenPassage } from '../prayers/SpokenPassage'
import { Icon } from '../ui/Icon'
import { CribBlock } from './CribBlock'
import { GracesBlock } from './GracesBlock'
import { MassDaysBlock } from './MassDaysBlock'
import { ShareBlock } from './ShareBlock'

type BlockOf<T extends SpecialBlock['tipo']> = Extract<SpecialBlock, { tipo: T }>

function GuidedBlock({ block }: { readonly block: BlockOf<'oracoes-guiadas'> }) {
  const { open } = useApp()
  return (
    <section className="panel guided-panel">
      <h2 className="panel-heading">{block.titulo}</h2>
      <p className="special-text">{block.texto}</p>
      <div className="guided-options">
        {block.opcoes.map(({ guiadaId, tempo }) => (
          <button key={guiadaId} type="button" className="guided-option" onClick={() => open({ kind: 'guiada', id: guiadaId })}>
            <span className="guided-flame" aria-hidden="true" />
            <span>
              <strong>{specialGuidedPrayer(guiadaId)?.titulo}</strong>
              <small>{tempo}</small>
            </span>
            <Icon name="avancar" />
          </button>
        ))}
      </div>
    </section>
  )
}

function QuestionsBlock({ block }: { readonly block: BlockOf<'perguntas'> }) {
  return (
    <section className="special-group" aria-label={block.titulo}>
      <h2 className="group-title">{block.titulo}</h2>
      <div className="special-questions">
        {block.itens.map((item) => (
          <details key={item.pergunta} className="accordion-item">
            <summary>{item.pergunta}</summary>
            <div className="special-answer">
              <p>{item.resposta}</p>
              {item.fonte && <small>{item.fonte}</small>}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

function TimelineBlock({ block }: { readonly block: BlockOf<'roteiro'> }) {
  return (
    <section className="panel">
      <h2 className="panel-heading">{block.titulo}</h2>
      <ol className="special-timeline">
        {block.itens.map((item) => (
          <li key={item.titulo}>
            <p className="info-label">{item.quando}</p>
            <h3>{item.titulo}</h3>
            <p>{item.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function ReadingBlock({ block }: { readonly block: BlockOf<'leitura'> }) {
  return (
    <section className="panel special-reading">
      <h2 className="panel-heading">{block.titulo}</h2>
      <p className="info-label">{block.referencia}</p>
      <div className="prayer-text is-reading">
        <SpokenPassage passage={spokenTexts(block.paragrafos, recordedClip)} verses={block.paragrafos.map((pt) => ({ pt }))} />
      </div>
      {block.nota && <p className="special-note">{block.nota}</p>}
      <p className="source">{block.credito}</p>
    </section>
  )
}

function SongBlock({ block }: { readonly block: BlockOf<'canto'> }) {
  return (
    <section className="panel special-song">
      <h2 className="panel-heading">{block.titulo}</h2>
      <SingAlong />
      <p className="source">{block.credito}</p>
    </section>
  )
}

function MusicBlock({ block }: { readonly block: BlockOf<'musicas'> }) {
  return (
    <section className="panel special-music">
      <h2 className="panel-heading">{block.titulo}</h2>
      <p className="special-text">{block.texto}</p>
      {CAROLS.map((carol) => (
        <div key={carol.slug} className="special-carol">
          <h3>{carol.titulo}</h3>
          <p>{carol.sobre}</p>
          <SongButton song={carol} label="Tocar" />
          <SongCredit song={carol} />
        </div>
      ))}
    </section>
  )
}

function ShortcutsBlock({ block }: { readonly block: BlockOf<'atalhos'> }) {
  const { open } = useApp()
  return (
    <section className="panel">
      <h2 className="panel-heading">{block.titulo}</h2>
      <div className="row-links">
        {block.itens.map((item) => (
          <RowLink key={item.titulo} title={item.titulo} detail={item.detalhe} onClick={() => open(item.page)} />
        ))}
      </div>
    </section>
  )
}

export function SpecialBlockView({ block, active }: { readonly block: SpecialBlock; readonly active: ActiveSpecial }) {
  switch (block.tipo) {
    case 'presepio':
      return <CribBlock block={block} active={active} />
    case 'dias-de-missa':
      return <MassDaysBlock block={block} active={active} />
    case 'oracoes-guiadas':
      return <GuidedBlock block={block} />
    case 'compartilhar':
      return <ShareBlock block={block} />
    case 'gracas':
      return <GracesBlock block={block} active={active} />
    case 'perguntas':
      return <QuestionsBlock block={block} />
    case 'roteiro':
      return <TimelineBlock block={block} />
    case 'leitura':
      return <ReadingBlock block={block} />
    case 'canto':
      return <SongBlock block={block} />
    case 'musicas':
      return <MusicBlock block={block} />
    case 'atalhos':
      return <ShortcutsBlock block={block} />
  }
}
