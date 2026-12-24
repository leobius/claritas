import type { GuidedPath } from '../types'

const path: GuidedPath = {
  id: 'um-mes-depois',
  titulo: 'Já vou há um tempo',
  chamada: 'As primeiras Missas passaram. O que vem agora?',
  abertura: {
    titulo: 'Você já sabe onde gosta de sentar.',
    texto: 'Já reconhece um rosto, já sabe a hora de levantar. Daqui em diante são poucas coisas, repetidas com calma.',
    cena: 'banco',
  },
  passos: [
    {
      titulo: 'O que a Igreja pede de mim?',
      texto:
        'Cinco coisas: a Missa nos Domingos e dias santos, a confissão ao menos uma vez por ano, a comunhão ao menos na Páscoa, jejum e abstinência nos dias marcados, e ajudar a Igreja como cada um puder.',
      nota: 'O Catecismo chama isso de "o mínimo indispensável" para rezar e crescer no amor a Deus e ao próximo.',
      cena: 'nave',
    },
    {
      titulo: 'Que dias santos são esses?',
      texto:
        'No Brasil, quatro ficam no próprio dia, mesmo no meio da semana: Santa Maria, Mãe de Deus (1º de janeiro), Corpus Christi, Imaculada Conceição (8 de dezembro) e Natal. Outros, como a Epifania e a Assunção, passam para o Domingo.',
      nota: 'A Missa da véspera, no fim do dia, também vale. E quem falta por doença ou outro motivo sério não tem culpa.',
      veja: { rotulo: 'Ver no calendário', leva: { tipo: 'pagina', page: { kind: 'calendario' } } },
      cena: 'povo',
    },
    {
      titulo: 'De quanto em quanto tempo me confesso?',
      texto:
        'Antes de comungar, sempre que houver pecado grave. Fora isso, a Igreja recomenda confessar também as faltas de todo dia. Escolha um ritmo que você consiga manter. Há quem vá uma vez por mês.',
      dizer: 'Padre, queria me confessar com mais frequência. Que ritmo o senhor me aconselha?',
      nota: 'O Catecismo diz que isso ajuda a formar a consciência, a lutar contra as más inclinações e a deixar-se curar por Cristo.',
      veja: { rotulo: 'Como se confessar', leva: { tipo: 'aba', tab: 'aprender', parte: 'confissao' } },
      cena: 'confissao',
    },
    {
      titulo: 'O que são as primeiras sextas-feiras?',
      texto:
        'Na primeira sexta-feira do mês, muita gente vai à Missa e comunga em honra do Coração de Jesus, por nove meses seguidos. O costume vem de Santa Margarida Maria, no século XVII, quando a comunhão era rara.',
      nota: 'A Igreja aprova e pede um cuidado: não é uma garantia. É um jeito de voltar sempre à confissão e à comunhão. O Domingo continua vindo primeiro.',
      cena: 'sacrario',
    },
    {
      titulo: 'E a carne na sexta-feira?',
      texto:
        'Toda sexta-feira a Igreja lembra a morte de Jesus com uma penitência. Quem já fez 14 anos deixa a carne ou, no Brasil, outro alimento, ou faz outro gesto, como uma obra de caridade ou uma oração.',
      nota: 'Na Quarta-feira de Cinzas e na Sexta-feira Santa há também o jejum, dos 18 aos 59 anos. Se a sexta cai numa solenidade, como o Natal, não há penitência.',
      veja: { rotulo: 'De onde vem esse costume', leva: { tipo: 'pagina', page: { kind: 'costume', id: 'sexta-feira-sem-carne' } } },
      cena: 'noite',
    },
    {
      titulo: 'Falta a Primeira Comunhão ou a Crisma?',
      texto:
        'Não há idade máxima. Pergunte na secretaria da paróquia quando começa a próxima turma. A Crisma completa o Batismo, e é preciso ser crismado para ser padrinho ou madrinha de alguém.',
      dizer: 'Quando começa a próxima turma de Crisma para a minha idade?',
      veja: { rotulo: 'Batismo, Comunhão e Crisma', leva: { tipo: 'caminho', id: 'quero-ser-batizado' } },
      cena: 'altar',
    },
    {
      titulo: 'E se eu quiser conversar com alguém?',
      texto:
        'A tradição chama isso de direção espiritual: conversar de tempos em tempos com um padre, uma religiosa ou um leigo bem formado sobre a sua vida com Deus. Quem decide, diante de Deus, continua sendo você.',
      dizer: 'Padre, eu poderia conversar com o senhor de vez em quando sobre a minha vida de oração?',
      nota: 'É para todos, em qualquer caminho de vida. Se você pensa em ser padre ou religiosa, pergunte também pela pastoral vocacional da diocese.',
      cena: 'saida',
    },
  ],
  fim: {
    titulo: 'Escolha uma coisa para este mês.',
    texto: 'O resto pode esperar. Jesus não tem pressa e já caminha com você.',
    acoes: [
      { rotulo: 'Achar o meu lugar', leva: { tipo: 'caminho', id: 'meu-lugar' } },
      { rotulo: 'A vontade esfriou', leva: { tipo: 'caminho', id: 'esfriou' } },
      { rotulo: 'Meu dia com Deus', leva: { tipo: 'pagina', page: { kind: 'rotina' } } },
    ],
  },
  fontes: [
    'Catecismo da Igreja Católica, nn. 2041 a 2043 (o que a Igreja pede), 1306 (a Crisma completa o Batismo), 1457 e 1458 (a confissão, também das faltas de todo dia), 2180 e 2181 (o Domingo) (vatican.va).',
    'Compêndio do Catecismo da Igreja Católica, n. 432.',
    'Código de Direito Canônico, câns. 874 e 893 (padrinhos), 920 (a comunhão na Páscoa), 988 e 989 (a confissão), 1246 a 1248 (os dias santos) e 1250 a 1253 (a penitência).',
    'Dias santos no Brasil: Diretório da Liturgia da CNBB, transcrito pela Diocese de Guarulhos (decreto de 2022, nota 1) e pela Arquidiocese do Rio de Janeiro (circular de outubro de 2025).',
    'Penitência da sexta-feira no Brasil: norma da CNBB transcrita pelo portal do Santuário Nacional de Aparecida (a12.com).',
    'Congregação para o Culto Divino, Diretório sobre a piedade popular e a liturgia (2002), n. 171: as nove primeiras sextas-feiras e o cuidado que pedem.',
    'Papa Francisco, Dilexit nos (2024), nn. 84 e 119 a 121.',
    'Congregação para o Clero, O sacerdote ministro da misericórdia divina (2011), nn. 65, 66, 106 e 109: a direção espiritual.',
  ],
}

export default path
