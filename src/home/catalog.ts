import type { WidgetId } from '../storage/preferences'

export interface WidgetInfo {
  readonly label: string
  readonly description: string
}

export const WIDGET_INFO: Readonly<Record<WidgetId, WidgetInfo>> = {
  'dia-liturgico': { label: 'Dia litúrgico', description: 'O tempo, a cor e o sentido da semana.' },
  devocao: { label: 'Meu santo de devoção', description: 'A pintura e quantos dias faltam para a festa.' },
  'rezar-hoje': { label: 'Para rezar hoje', description: 'As orações sugeridas para a festa ou o tempo do dia.' },
  reflexao: { label: 'Reflexão da semana', description: 'O sentido da semana litúrgica e como vivê-la.' },
  novenas: { label: 'Suas novenas', description: 'Em que dia está cada novena que você começou.' },
  'oracao-do-dia': { label: 'Oração do dia', description: 'Uma oração e os mistérios do terço de hoje.' },
  'canto-do-dia': { label: 'Canto do dia', description: 'Um canto gregoriano escolhido para o tempo ou a festa do dia, para ouvir enquanto usa o app.' },
  'proxima-festa': { label: 'Próxima festa', description: 'A próxima solenidade ou festa do calendário.' },
  'santo-do-dia': { label: 'Santos do dia', description: 'Quem a Igreja lembra hoje, além da celebração principal.' },
}
