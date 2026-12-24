import type { GuidedPath } from '../types'

const path: GuidedPath = {
  id: 'esfriou',
  titulo: 'A vontade esfriou',
  chamada: 'Já não sinto nada quando rezo. É normal?',
  abertura: {
    titulo: 'Aconteceu com os santos também.',
    texto: 'Alguns escreveram sobre isso sem esconder nada, e deixaram conselhos que servem até hoje. Deus não foi embora.',
    cena: 'lamparina',
  },
  passos: [
    {
      titulo: 'Não sinto nada quando rezo',
      texto:
        'A tradição chama isso de aridez, ou secura. O Catecismo diz que é "o momento da fé pura": ficar com Jesus sem receber nada em troca. Sente, faça o sinal da cruz e fique o tempo de sempre, mesmo em silêncio.',
      dizer: 'Jesus, hoje eu não sinto nada. Vim mesmo assim.',
      nota: 'Nessas horas, São Francisco de Sales aconselhava ler um livro com atenção, ou abraçar o crucifixo.',
      cena: 'sacrario',
    },
    {
      titulo: 'Minha cabeça vai longe',
      texto:
        'A de todo mundo vai. Não corra atrás do pensamento nem brigue com ele. O Catecismo ensina que basta voltar ao coração. Às vezes ajuda ter um terço na mão, para os dedos segurarem a oração.',
      veja: { rotulo: 'Rezar o terço', leva: { tipo: 'pagina', page: { kind: 'terco' } } },
      cena: 'noite',
    },
    {
      titulo: 'Estou com vontade de largar tudo',
      texto:
        'Santo Inácio de Loyola aconselhava: na hora da tristeza, não mude o que você decidiu quando estava bem. Fique firme e reze um pouco mais do que de costume. Depois, com calma, você olha de novo.',
      nota: 'O papa Francisco repetia o mesmo conselho: nunca fazer mudanças em tempo de desolação, que é essa tristeza que esfria a fé.',
      cena: 'banco',
    },
    {
      titulo: 'Nunca tenho tempo',
      texto:
        'O Catecismo fala disso: na hora de rezar, aparecem mil trabalhos que parecem urgentes. Prenda a oração a algo que você já faz, como escovar os dentes ou esperar o ônibus. Dois minutos bastam para recomeçar.',
      veja: { rotulo: 'Escolher uma hora', leva: { tipo: 'pagina', page: { kind: 'rotina' } } },
      cena: 'porta',
    },
    {
      titulo: 'Caí de novo no mesmo erro',
      texto:
        'Quem é humilde não se espanta com a própria fraqueza: ela o leva a confiar mais. Peça perdão hoje mesmo, com as suas palavras, procure a confissão e volte ao seu lugar no Domingo.',
      nota: 'Santa Teresa de Ávila largou a oração por achar que não merecia rezar. Depois avisou: por mais que erre, quem começou não a deixe.',
      veja: { rotulo: 'Por que eu caio sempre?', leva: { tipo: 'pagina', page: { kind: 'pergunta', id: 'caio-sempre' } } },
      cena: 'confissao',
    },
    {
      titulo: 'Meus amigos acham estranho',
      texto:
        'Santa Teresa já se queixava disso no século XVI: quando alguém começa a se dar a Deus, há muitos que falam mal. O conselho dela era buscar companhia. Um amigo que também reza já muda muita coisa.',
      veja: { rotulo: 'Chamar para ir comigo', leva: { tipo: 'convite', id: 'ir-comigo' } },
      cena: 'povo',
    },
  ],
  fim: {
    titulo: 'Fique mais um pouco.',
    texto: 'Nos dias em que você não sente nada, Jesus ama você do mesmo jeito. Volte amanhã, nem que seja por dois minutos.',
    acoes: [
      { rotulo: 'Quinze minutos com Jesus', leva: { tipo: 'caminho', id: 'diante-do-sacrario' } },
      { rotulo: 'Achar o meu lugar', leva: { tipo: 'caminho', id: 'meu-lugar' } },
      { rotulo: 'Meu dia com Deus', leva: { tipo: 'pagina', page: { kind: 'rotina' } } },
    ],
  },
  fontes: [
    'Catecismo da Igreja Católica, nn. 2728 a 2733: as distrações, a aridez, a falta de tempo e o desânimo (vatican.va).',
    'Santa Teresa de Ávila, Livro da Vida, 7, 20 a 22 (a companhia dos amigos) e 8, 5 (não deixar a oração).',
    'Santo Inácio de Loyola, Exercícios Espirituais, nn. 318 e 319.',
    'São Francisco de Sales, Introdução à vida devota, II, 9 e IV, 14.',
    'Papa Francisco, audiência geral de 26 de outubro de 2022, sobre a desolação (vatican.va).',
  ],
}

export default path
