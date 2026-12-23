import type { EncounterCover } from '../types'

export default [
  {
    id: 'sao-patricio',
    gancho: 'Dizia que, antes de Deus o levantar, era como uma pedra no fundo da lama.',
    onde: 'Irlanda, século V',
    seculo: 5,
    virada: 'São Patrício foi levado como escravo para a Irlanda. Cuidando de rebanhos, na neve e na chuva, rezava, e a sua fé cresceu. Fugiu e, anos depois, escolheu voltar, para falar de Cristo ao mesmo povo.',
    marcas: ['Voltou à terra onde foi escravo', 'Rezava na neve, no gelo e na chuva', 'Tinha medo de escrever mal'],
    situacoes: [
      { id: 'me-machucaram', fato: 'Foi capturado por piratas e viveu seis anos como escravo, até conseguir fugir.' },
      { id: 'riram-de-mim', fato: 'Escreveu que muitos o desprezavam e que não tinha estudado como os outros.' },
      { id: 'duvida', fato: 'Escreveu que, na juventude, não conhecia Deus de verdade. A fé cresceu no cativeiro.' },
    ],
    jeitos: [
      { id: 'mal-na-escola', fato: 'Contou que não tinha estudado como os outros e temia o que diriam do seu texto.' },
      { id: 'tenho-medo', fato: 'Demorou a escrever a própria vida, com medo do que diriam.' },
      { id: 'teimosia', fato: 'Andou cerca de duzentas milhas até o mar para conseguir voltar para casa.' },
    ],
    idades: [{ anos: 16, fato: 'Por volta desta idade, foi levado por piratas para a Irlanda, como escravo.' }],
    grupos: ['convertidos'],
    trato: 'ele',
    tom: 'luz',
    vitrine: false,
  },
  {
    id: 'sao-jose',
    gancho: 'O Evangelho conta quatro sonhos dele e não guarda nenhuma palavra que ele tenha dito.',
    onde: 'Nazaré, Galileia, século I',
    seculo: 1,
    virada: 'No primeiro sonho, um anjo disse a São José que não tivesse medo de receber Maria como esposa: o menino que ela esperava vinha do Espírito Santo. Ele acordou e fez como o anjo mandou.',
    marcas: ['Fugiu de noite para salvar o Menino', 'Carpinteiro, da família do rei Davi', 'Deu a Jesus um nome e um ofício'],
    situacoes: [{ id: 'quero-amar', fato: 'Recebeu Maria como esposa e, no perigo, levou a família para o Egito.' }],
    jeitos: [
      { id: 'fala-pouco', fato: 'O Evangelho não guarda nenhuma palavra dele, só o que ele fez.' },
      { id: 'mao-na-massa', fato: 'Era artesão, carpinteiro em Nazaré.' },
    ],
    idades: [],
    grupos: ['evangelho', 'casados'],
    trato: 'ele',
    tom: 'luz',
    vitrine: true,
  },
] satisfies readonly EncounterCover[]
