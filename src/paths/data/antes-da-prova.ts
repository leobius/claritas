import type { GuidedPath } from '../types'

const path: GuidedPath = {
  id: 'antes-da-prova',
  titulo: 'Prova amanhã',
  chamada: 'Três minutos para a noite antes da prova ou da entrevista.',
  abertura: {
    titulo: 'Três minutos, e cama',
    texto: 'Jesus disse: "não vos preocupeis com o dia de amanhã" (Mt 6,34). Na véspera da prova, parece impossível. Aqui ninguém promete nota boa. É só rezar um pouco e ir dormir.',
    cena: 'noite',
  },
  passos: [
    {
      titulo: 'Feche o caderno',
      texto: 'Por hoje, chega. Separe a caneta e o documento, ponha o despertador. Depois respire fundo, três vezes, bem devagar. Dormir ajuda a memória a guardar o que você estudou.',
      nota: 'Estudou menos do que queria? Deus sabe como foi o seu dia. Durma mesmo assim.',
    },
    {
      titulo: 'Um santo distraído',
      texto:
        'Os colegas o chamavam de "boca aberta", de tanto olhar para o alto. São José de Cupertino, italiano do século XVII, estudou com dificuldade e chegou a ser padre. Os estudantes pedem que ele reze por eles, como se pede a um amigo.',
      dizer: 'São José de Cupertino, reza por mim amanhã.',
      nota: 'Conta a tradição que, no exame, caiu justo o trecho que ele sabia bem. Com você pode cair outro, e ele reza por você também.',
    },
    {
      titulo: 'Uma oração pequena',
      texto: 'Pede três coisas: calma, memória e honestidade. Nota, não. Leia devagar, uma vez só. Se for entrevista, troque a palavra, ou diga do seu jeito.',
      dizer: 'Senhor, tenho prova amanhã. Eu peço calma, memória para o que estudei e honestidade para o que eu não souber. Fica comigo. Amém.',
    },
    {
      titulo: 'Deixe o resultado com Deus',
      texto: 'Amanhã você faz a sua parte, do jeito que der. Pode ir bem, pode ir mal. Se for mal e doer, Deus continua com você. O amor dele não depende de nota.',
      dizer: 'Deus, amanhã eu faço a minha parte. O resultado fica nas tuas mãos.',
      nota: 'Se o medo é da reação em casa, ou se ele não passa nem depois da prova, conte a um adulto em quem você confia: alguém da família, da escola ou da paróquia.',
    },
  ],
  fim: {
    titulo: 'Agora dorme.',
    texto: 'Deus cuida de você. Pode dormir. Ele não dorme, "nem cochila", diz um salmo (Sl 121(120),4). A história de São José de Cupertino pode ficar para amanhã.',
    acoes: [
      { rotulo: 'Boa noite', leva: { tipo: 'fechar' } },
      { rotulo: 'Quem foi São José de Cupertino', leva: { tipo: 'pagina', page: { kind: 'santo', id: 'sao-jose-de-cupertino' } } },
    ],
  },
  fontes: [
    'João Paulo II, mensagem pelo quarto centenário do nascimento de São José de Cupertino, 22 de fevereiro de 2003, n. 3, e discurso de 25 de outubro de 2003 (vatican.va).',
    'Vatican News, Santo do dia, 18 de setembro: os estudos difíceis, o trecho que caiu no exame e a ordenação em 1628 (vaticannews.va).',
    'Catholic Encyclopedia, St. Joseph of Cupertino: o apelido "boca aberta" (newadvent.org).',
    'Catecismo da Igreja Católica, nn. 604 e 605 (Deus ama antes de qualquer mérito), 956 e 2683 (os santos rezam por nós) (vatican.va).',
    'Bíblia, na tradução lida nas Missas no Brasil: Mt 6,34 (Vatican News, Palavra do dia de 20 de junho de 2026) e Sl 121(120),4 (Lecionário Dominical, 29º Domingo do Tempo Comum, ano C).',
    'Bento XVI, catequeses de 4 de maio de 2005 (Salmo 121(120): Deus que não dorme) e de 31 de agosto de 2005 (Salmo 127(126): o esforço e o sono confiados a Deus) (vatican.va).',
    'Sono, aprendizado e memória: instituto de saúde NHLBI, dos Estados Unidos (nhlbi.nih.gov).',
  ],
}

export default path
