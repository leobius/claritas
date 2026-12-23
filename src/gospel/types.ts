import type { EncounterScene, SituationId } from '../saints/encontros/types'

export interface GospelEncounter {
  readonly id: string
  readonly quem: string
  readonly gancho: string
  readonly onde: string
  readonly virada: string
  readonly cenas: readonly EncounterScene[]
  readonly palavra: { readonly texto: string; readonly fonte: string }
  readonly oracao: string
  readonly gesto: string
  readonly imagem: string
  readonly referencia: string
  readonly situacoes: readonly SituationId[]
}
