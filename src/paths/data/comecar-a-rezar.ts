import type { GuidedPath } from '../types'

const path: GuidedPath = {
  id: 'comecar-a-rezar',
  titulo: 'Nunca rezei. Como começo?',
  chamada: 'Dois minutos no quarto, sem ninguém ver.',
  abertura: {
    titulo: 'Os amigos de Jesus também pediram ajuda',
    texto: 'Um deles disse: "Senhor, ensina-nos a rezar" (Lc 11,1). Rezar é estar com Deus, falando ou em silêncio. Quem chama primeiro é Ele. Sem pressa: uma tela de cada vez.',
    cena: 'lamparina',
  },
  passos: [
    {
      titulo: 'Primeiro, um lugar',
      texto: 'A cama, uma cadeira, o chão. Se o quarto é de mais gente, serve a cozinha vazia ou o quintal. Deixe o telefone sem som e, depois de ler cada tela, virado para baixo.',
      nota: 'O conselho é de Jesus: "entra no teu quarto, fecha a porta" (Mt 6,6). Se não houver porta, feche os olhos.',
      cena: 'noite',
    },
    {
      titulo: 'O sinal da cruz',
      texto:
        'Com a mão direita, toque a testa: "Em nome do Pai". Desça até o peito: "e do Filho". Vá ao ombro esquerdo e depois ao direito: "e do Espírito Santo". Junte as mãos: "Amém". Trocou os ombros? Deus entende.',
      dizer: 'Em nome do Pai, e do Filho, e do Espírito Santo. Amém.',
      nota: 'Pai, Filho e Espírito Santo: um só Deus. A cruz lembra que Jesus deu a vida por você e ressuscitou. É assim que a Igreja começa a rezar.',
    },
    {
      titulo: 'Diga uma frase sua',
      texto: 'Em voz baixa ou só por dentro, como se fala com quem gosta da gente. Deus não espera palavras bonitas. Se hoje só sair esta frase, já é oração.',
      dizer: 'Deus, eu não sei rezar, mas estou aqui.',
      nota: 'Até São Paulo, o apóstolo, escreveu: "nós não sabemos o que pedir, nem como pedir" (Rm 8,26). O Espírito Santo vem ajudar.',
    },
    {
      titulo: 'E se não vier mais nada?',
      texto: 'Acontece com quase todo mundo. Três começos ajudam: "Deus, hoje eu", "Eu queria pedir" e "Obrigado por". Termine com o que for verdade: raiva, medo, saudade. Pode até reclamar.',
      dizer: 'Deus, hoje eu senti saudade. Eu queria pedir por um amigo. Obrigado por quem me fez rir.',
      nota: 'Muita gente contava ao papa Francisco que tinha se zangado com Deus. Ele respondia: "esta é uma forma de oração".',
    },
    {
      titulo: 'Agora, um pouco de silêncio',
      texto: 'Fique um minuto sem dizer nada, com o telefone virado para baixo. Não precisa sentir nada. Se a cabeça correr, tudo bem. Jesus está vivo e está com você, mesmo quando parece calado.',
      nota: 'Santa Teresinha escreveu que a oração é "um impulso do coração, é um simples olhar lançado para o céu" (Catecismo, n. 2558).',
    },
    {
      titulo: 'A oração que Jesus ensinou',
      texto:
        'É o Pai-Nosso (Mt 6,9-13). Se você sabe, reze inteiro, devagar. Se não sabe, diga só o começo: a oração completa está no fim deste caminho. Ela diz "nosso", não "meu". A Igreja inteira reza com você.',
      dizer: 'Pai nosso, que estais nos céus, santificado seja o vosso nome.',
      nota: 'Se a palavra pai pesa para você, diga isso a Deus. Ele não é como quem machuca. E, se alguém machuca você, conte a um adulto em quem você confia: alguém da família, da escola ou da paróquia.',
      cena: 'povo',
    },
    {
      titulo: 'Termine como começou',
      texto: 'Faça o sinal da cruz outra vez. "Amém" quer dizer "assim seja": é como assinar embaixo do que você disse. Pronto. Você rezou.',
      dizer: 'Em nome do Pai, e do Filho, e do Espírito Santo. Amém.',
    },
  ],
  fim: {
    titulo: 'Amanhã, de novo',
    texto: 'Do mesmo jeito, ou com uma frase só. Se esquecer um dia, reze no outro. Ninguém está contando. E no Domingo, na Missa, o povo todo reza em voz alta esse mesmo Pai-Nosso.',
    acoes: [
      { rotulo: 'Rezar o Pai-Nosso inteiro', leva: { tipo: 'pagina', page: { kind: 'oracao', id: 'pai-nosso' } } },
      { rotulo: 'Conhecer a Ave-Maria', leva: { tipo: 'pagina', page: { kind: 'oracao', id: 'ave-maria' } } },
      { rotulo: 'Ver os gestos passo a passo', leva: { tipo: 'aba', tab: 'aprender', parte: 'gestos' } },
    ],
  },
  fontes: [
    'Catecismo da Igreja Católica, nn. 253 (um só Deus), 1235 e 2157 (sinal da cruz), 2558, 2559 e 2565 (o que é rezar), 2567 (Deus chama primeiro), 2655, 2700, 2759, 2773, 2776, 2779, 2792, 2793 e 2856 (Pai-Nosso e Amém) (vatican.va).',
    'Bíblia: Lc 11,1, Mt 6,6, Mt 6,9-13 e Rm 8,26, na tradução lida nas Missas no Brasil (Vatican News, Palavra do dia de 27 de julho de 2025 e de 18 de fevereiro, 24 de fevereiro e 19 de julho de 2026).',
    'Cerimonial dos Bispos, n. 108, nota 81, na versão italiana: da testa ao peito e do ombro esquerdo ao direito.',
    'Papa Francisco, audiência geral de 3 de junho de 2020: zangar-se com Deus também é oração (vatican.va).',
    'Papa Francisco, Evangelii gaudium (2013), n. 164, e Christus vivit (2019), n. 154: Jesus vivo, ao nosso lado, mesmo quando parece calado (vatican.va).',
  ],
}

export default path
