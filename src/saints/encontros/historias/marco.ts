import type { EncounterStory } from '../types'

export default [
  {
    id: 'sao-patricio',
    cenas: [
      {
        rotulo: 'Com quase 16 anos',
        texto: 'Piratas o levaram com milhares de outros. O pai era diácono e o avô, padre, mas ele mesmo diz que ainda não conhecia Deus de verdade.',
      },
      {
        rotulo: 'O navio',
        texto: 'Depois de seis anos, fugiu e andou até o mar. O capitão, zangado, não o quis a bordo. Patrício saiu rezando e, antes de acabar a oração, foi chamado de volta.',
      },
      {
        rotulo: 'Um sonho, já livre',
        texto: 'Em sonho, ouviu a voz dos irlandeses: "Nós te pedimos, santo jovem, que venhas e caminhes de novo entre nós." Preparou-se e voltou como bispo.',
      },
      {
        rotulo: 'Já velho',
        texto: 'Demorou a escrever a própria vida, com medo do que diriam, porque não tinha estudado como os outros. Escreveu mesmo assim. É um dos textos mais antigos da Igreja naquelas ilhas.',
      },
    ],
    gesto: 'Reze hoje por alguém que foi duro com você. Não precisa procurar a pessoa, basta dizer o nome dela a Deus.',
    frase: { texto: 'aquele que é poderoso veio e, na sua misericórdia, me ergueu e me pôs no alto do muro', fonte: 'São Patrício, Confissão' },
    laco: { id: null, sentido: 'recebeu', texto: 'Voltou e levou o Evangelho ao povo da terra onde tinha sido escravo.' },
  },
  {
    id: 'sao-jose',
    cenas: [
      {
        rotulo: 'Belém',
        texto: 'Foi com Maria a Belém por causa do recenseamento, e ali Jesus nasceu. Coube a José dar ao menino o nome que o anjo tinha indicado.',
      },
      {
        rotulo: 'De noite',
        texto: 'Herodes queria matar o menino. Avisado em sonho, José não esperou amanhecer: levantou-se e levou a família para o Egito. Só voltou quando outro sonho avisou.',
      },
      {
        rotulo: 'Jesus aos doze anos',
        texto: 'O menino se perdeu e foi encontrado no Templo. Maria lhe disse: "Teu pai e eu te procurávamos aflitos." É a última cena em que José aparece.',
      },
      {
        rotulo: 'Na mesa de um papa',
        texto: 'O papa Francisco tinha uma imagem de São José dormindo. Quando havia um problema, escrevia um bilhete e o punha debaixo dela, para que o santo rezasse por aquilo.',
      },
    ],
    gesto: 'Escreva num papel o que preocupa você. Leia para Deus, peça a São José que reze junto e vá dormir.',
    frase: null,
    laco: { id: 'santa-maria-mae-de-deus', sentido: 'juntos', texto: 'Com Maria, sua esposa, foi a Belém, fugiu para o Egito e procurou Jesus.' },
  },
] satisfies readonly EncounterStory[]
