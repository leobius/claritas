import { IMAGES } from '../../content/images'
import type { Special } from '../types'
import { GUIADAS_DO_NATAL } from './guiadas'
import { PARTES_DO_NATAL } from './partes'
import { christmasPeriod } from './periodo'
import { GRAVACOES_DO_NATAL } from './voz'

export const NATAL_E_ANO_NOVO: Special = {
  id: 'natal-e-ano-novo',
  titulo: 'O Natal na sua casa',
  intro: 'O que preparar, como rezar na ceia e como começar o ano com Deus.',
  arte: IMAGES.natal,
  periodo: christmasPeriod,
  avisos: [
    {
      id: 'natal',
      desde: (ano) => `${ano}-12-16`,
      parte: 'natal',
      chamada: 'Especial de Natal',
      titulo: 'Tem lugar na sua casa?',
      texto: 'Monte o presépio, veja os dias de Missa e descubra como rezar em família na hora da ceia.',
      botao: 'Preparar o Natal',
      contagem: { ate: (ano) => `${ano}-12-25`, hoje: 'Hoje é Natal', evento: 'o Natal' },
    },
    {
      id: 'ceia',
      desde: (ano) => `${ano}-12-24`,
      parte: 'ceia',
      chamada: 'Hoje é a noite santa',
      titulo: 'Quem vai puxar a oração?',
      texto: 'Pode ser você. O passo a passo está pronto: a leitura, a bênção da mesa e o Menino no presépio.',
      botao: 'Ver a oração da ceia',
    },
    {
      id: 'dia-de-natal',
      desde: (ano) => `${ano}-12-25`,
      parte: 'natal',
      chamada: 'Nasceu para nós o Salvador',
      titulo: 'Feliz e santo Natal!',
      texto: 'O Menino já pode ir para a manjedoura. E a festa está só começando: a Igreja celebra o Natal por oito dias.',
      botao: 'Abrir o presépio',
    },
    {
      id: 'ano-novo',
      desde: (ano) => `${ano}-12-28`,
      parte: 'ano-novo',
      chamada: 'Ano novo',
      titulo: 'O seu ano em três graças',
      texto: 'Agradeça o ano que passou e entregue o próximo a Deus. Há uma oração para a virada.',
      botao: 'Fechar o ano com Deus',
      contagem: { ate: (ano) => `${ano + 1}-01-01`, hoje: 'Feliz ano novo', evento: 'o ano novo' },
    },
  ],
  momentos: [
    { guiadaId: 'ceia-de-natal', texto: 'Antes de servir, agradeçam juntos. O passo a passo está pronto.', de: (ano) => `${ano}-12-24T19`, ate: (ano) => `${ano}-12-25T03` },
    { guiadaId: 'virada-do-ano', texto: 'Agradeça o ano que passou e entregue o próximo a Deus.', de: (ano) => `${ano}-12-31T21`, ate: (ano) => `${ano + 1}-01-01T02` },
  ],
  partes: PARTES_DO_NATAL,
  guiadas: GUIADAS_DO_NATAL,
  gravacoes: GRAVACOES_DO_NATAL,
}
