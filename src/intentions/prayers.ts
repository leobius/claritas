import type { IntentionPrayer } from './types'

export const INTENTION_PRAYERS: readonly IntentionPrayer[] = [
  {
    id: 'querida',
    rotulo: 'Uma pessoa querida',
    oracao:
      'Jesus, eu te agradeço por {nome}. Cuida de {nome} em casa, na rua e onde eu não estiver. Que hoje seja um dia bom, com gente boa por perto. E que eu seja uma dessas pessoas. Amém.',
    gesto: 'Conte hoje a essa pessoa uma coisa que ela fez e que você não esqueceu. Pode ser na mesa, sem cerimônia.',
  },
  {
    id: 'longe',
    rotulo: 'Alguém que anda longe',
    oracao:
      'Deus, hoje eu te falo de {nome}, que anda longe. Eu sinto falta. Para ti, ninguém está longe demais. Acompanha {nome} por onde for e mostra o caminho até ti. Me ensina a esperar sem cobrar. Amém.',
    gesto: 'Se essa pessoa faz bem a você, mande um "lembrei de você hoje". Só isso, sem cobrar visita nem resposta.',
  },
  {
    id: 'doente',
    rotulo: 'Alguém doente',
    oracao:
      'Senhor, cuida de {nome}, que está doente. Queria poder fazer mais, e te peço a cura. Dá força quando doer e um sono bom à noite. Dá paciência e descanso a quem cuida. Aconteça o que acontecer, fica ao lado de {nome}. Amém.',
    gesto: 'Pergunte a quem cuida o que está faltando: uma comida, uma compra, uma hora de sono. Se quem está doente quiser, a família pode pedir a visita de um padre.',
  },
  {
    id: 'triste',
    rotulo: 'Alguém triste',
    oracao:
      'Jesus, {nome} anda triste, e eu não sei o que dizer. Tu sabes onde dói. Consola {nome} e manda gente que saiba escutar. Me mostra como ficar perto, sem ter que resolver tudo. Amém.',
    gesto: 'Chame para conversar e escute sem pressa. Se algo assustar você, não guarde segredo: conte a um adulto em quem você confia. O 188, do CVV, atende dia e noite.',
  },
  {
    id: 'briga',
    rotulo: 'Alguém com quem briguei',
    oracao:
      'Deus, eu briguei com {nome}, e ainda dói. Não sei se já consigo perdoar, mas consigo rezar. Cuida de {nome} e cuida de mim. Me mostra o que foi culpa minha e tira de mim o peso do que não foi. E nos dá a paz, mesmo que demore. Amém.',
    gesto: 'Se der, comece você: um "oi" já serve. Se essa pessoa machuca você, não a procure: conte a um adulto em quem você confia.',
  },
  {
    id: 'partiu',
    rotulo: 'Alguém que já partiu',
    oracao:
      'Jesus, que saudade de {nome}. O amor não acaba, e tu venceste a morte. Perdoa o que houver para perdoar e recebe {nome} na tua casa. Consola quem ficou. Com a Igreja, eu peço: dai-lhe, Senhor, o descanso eterno, e brilhe para {nome} a vossa luz. Descanse em paz. Amém.',
    gesto: 'Com alguém de casa, peça na secretaria da paróquia uma Missa por essa pessoa. Basta o nome. É costume deixar uma oferta, mas quem não pode pede do mesmo jeito.',
  },
]
