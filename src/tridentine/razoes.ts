import { TRIDENTINE_ART } from './art'
import type { Reason } from './types'

export const REASONS: readonly Reason[] = [
  {
    titulo: 'Foi a Missa de muitos santos',
    texto: 'Foi nela que Frei Galvão e Padre Pio subiram ao altar. São Paulo VI escreveu que, nesse Missal, "muitos santos alimentaram copiosamente a sua piedade para com Deus".',
    arte: TRIDENTINE_ART.comunhao,
  },
  {
    titulo: 'O coração dela tem 1600 anos',
    texto: 'A grande oração do altar, o Cânon Romano, já aparece em Santo Ambrósio, por volta do ano 390. E continua viva na Missa de hoje: é a Oração Eucarística I.',
    arte: TRIDENTINE_ART.canon,
  },
  {
    titulo: 'O que era sagrado continua sagrado',
    texto: 'Bento XVI escreveu aos bispos em 2007: "Aquilo que para as gerações anteriores era sagrado, permanece sagrado e grande também para nós". Ele contou que muitos jovens se encantam com ela.',
    arte: TRIDENTINE_ART.pe,
  },
  {
    titulo: 'Estava aqui no começo do Brasil',
    texto: 'As primeiras Missas daqui, em 1500, foram no rito romano em latim, ainda antes do Missal de 1570. Caminha conta que, numa delas, os indígenas se ajoelharam junto na elevação da Hóstia.',
    arte: TRIDENTINE_ART.brasil,
  },
  {
    titulo: 'Latim, canto e silêncio',
    texto: 'O Concílio Vaticano II mandou conservar o latim, reconheceu o gregoriano como canto próprio da liturgia romana e pediu um silêncio sagrado. Nesta Missa você encontra os três juntos.',
    arte: TRIDENTINE_ART.silencio,
  },
  {
    titulo: 'Ajuda a viver a Missa de hoje',
    texto: 'Quem a conhece entende de onde vêm muitos gestos e orações da nossa Missa. A Igreja ensina que os dois Missais, separados por quatro séculos, "conservam uma única e mesma tradição".',
    arte: TRIDENTINE_ART.finais,
  },
]
