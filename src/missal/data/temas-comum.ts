export interface Theme {
  readonly texto: string
  readonly comoViver: string
}

export const ORDINARY_TIME: Theme = {
  texto:
    'O Tempo Comum não tem esse nome por ser banal. Em latim ele se chama tempus per annum, o tempo ao longo do ano, e "comum" vem das semanas contadas em ordem, uma depois da outra. São trinta e três ou trinta e quatro semanas, divididas em duas partes: uma entre o Natal e a Quaresma, outra entre Pentecostes e o Advento. O verde dos paramentos é a cor da esperança e das coisas que crescem; no calendário antigo, estes domingos se chamavam "depois da Epifania" e "depois de Pentecostes".',
  comoViver: 'Escolha para este Tempo Comum um hábito pequeno e constante, como ler o Evangelho do domingo na véspera, e mantenha-o semana após semana.',
}

export const THEMES: readonly Theme[] = [
  ORDINARY_TIME,
  {
    texto:
      'Todo domingo é o dia do Senhor, memória semanal da Ressurreição (Catecismo, 2174-2177). No ano 304, durante a perseguição de Diocleciano, os mártires de Abitina, no norte da África, foram presos por se reunirem para a Missa e responderam aos juízes: "sem o domingo não podemos viver". O preceito de ir à Missa e de guardar o descanso protege esse coração da semana.',
    comoViver: 'Guarde o domingo desta semana: Missa sem pressa, uma refeição em família e uma tarefa de trabalho deixada de lado de propósito.',
  },
  {
    texto:
      'Além da Missa, a Igreja reza todos os dias a Liturgia das Horas, o Ofício Divino que santifica as horas do dia com salmos, hinos e leituras. As duas horas principais são as Laudes, de manhã, e as Vésperas, ao entardecer. Os monges a cantam há mais de quinze séculos, e os leigos são convidados a rezar ao menos parte dela.',
    comoViver: 'Reze nesta semana as Laudes ou as Vésperas ao menos uma vez, mesmo que só um salmo e o cântico do Evangelho.',
  },
  {
    texto:
      'A Igreja guarda toda sexta-feira como dia de penitência, em memória da morte do Senhor (Código de Direito Canônico, cân. 1250-1251). A forma tradicional é a abstinência de carne; no Brasil, a CNBB permite substituí-la por outra obra de penitência, de oração ou de caridade. O que não se dispensa é fazer da sexta-feira um dia diferente.',
    comoViver: 'Nesta sexta-feira, deixe de comer carne ou escolha outra renúncia concreta, e reze às três da tarde lembrando a hora da cruz.',
  },
  {
    texto:
      'Desde a Idade Média o sábado é dedicado a Nossa Senhora. Nos sábados do Tempo Comum em que não há outra memória, o Missal oferece a celebração de Santa Maria no Sábado: Maria esperou com fé no sábado entre a cruz e a Ressurreição, e por isso a Igreja a honra no dia que precede o domingo.',
    comoViver: 'Neste sábado, reze o terço ou, ao menos, a Salve-Rainha, preparando o domingo com Maria.',
  },
  {
    texto:
      'Três vezes ao dia, às seis, ao meio-dia e às dezoito horas, os sinos das Igrejas tocavam o Angelus, e o povo parava o trabalho para lembrar a Encarnação. O costume se firmou entre os séculos XIII e XVI e ainda está vivo: o Papa reza o Angelus com os fiéis todo domingo ao meio-dia.',
    comoViver: 'Ponha um lembrete para o meio-dia e reze o Angelus todos os dias desta semana, onde estiver.',
  },
  {
    texto:
      'O Tempo Comum é também o tempo dos santos. Quase todo dia há uma memória, e o calendário vai apresentando mártires, doutores, virgens, pastores e leigos de todas as épocas. Dom Guéranger via nisso a Igreja peregrina que, depois de celebrar os mistérios de Cristo, mostra como eles frutificam na vida dos seus membros.',
    comoViver: 'Conheça nesta semana a vida de um santo do calendário e peça a ele uma graça concreta.',
  },
  {
    texto:
      'As leituras do domingo foram escolhidas para conversar entre si: a primeira leitura, quase sempre do Antigo Testamento, prepara o Evangelho, e o salmo responde a ela. Ler os textos antes da Missa muda a forma de ouvi-los. A tradição chama essa leitura orante de lectio divina: ler, meditar, rezar e contemplar.',
    comoViver: 'No sábado à noite, leia devagar o Evangelho do domingo e escolha uma frase para levar à Missa.',
  },
  {
    texto:
      'Os mestres espirituais recomendam o exame de consciência diário, breve, antes de dormir: agradecer, pedir luz, rever o dia, pedir perdão, propor-se para o dia seguinte. Quem o faz descobre os próprios padrões e chega à confissão sabendo o que dizer. A confissão frequente, mesmo sem pecados graves, é um costume antigo e muito recomendado pela Igreja.',
    comoViver: 'Faça o exame de consciência todas as noites desta semana e, se fizer tempo que não se confessa, marque a confissão.',
  },
  {
    texto:
      'Entre uma Missa e outra, o Senhor permanece no sacrário, e a lamparina acesa ao lado indica a sua presença. A visita ao Santíssimo, mesmo curta, é uma das devoções mais simples e mais recomendadas pelos santos; Santo Afonso de Ligório escreveu um livro inteiro de visitas para cada dia do mês.',
    comoViver: 'Entre numa Igreja nesta semana fora do horário da Missa, faça a genuflexão e fique alguns minutos em silêncio diante do sacrário.',
  },
  {
    texto:
      'A Igreja abençoa coisas para que elas nos lembrem de Deus: a água benta, as velas, os terços, as medalhas, as casas. São os sacramentais (Catecismo, 1667-1673). Não funcionam como amuletos; dispõem o coração para receber a graça e santificam os momentos comuns da vida.',
    comoViver: 'Mantenha água benta em casa, numa pequena pia na entrada, e faça o sinal da cruz com ela ao sair e ao voltar.',
  },
  {
    texto:
      'A tradição resume a caridade em catorze obras de misericórdia: sete corporais, como dar de comer a quem tem fome e visitar os doentes, e sete espirituais, como ensinar os ignorantes, consolar os tristes e rezar pelos vivos e pelos mortos (Catecismo, 2447). O Tempo Comum é o tempo de fazê-las sem alarde.',
    comoViver: 'Escolha uma obra de misericórdia para praticar nesta semana, uma corporal ou uma espiritual, e faça-a em silêncio.',
  },
]

export const MONTHS: Readonly<Record<number, Theme>> = {
  6: {
    texto:
      'Junho é tradicionalmente o mês do Sagrado Coração de Jesus. No Brasil é também o mês das festas juninas, que nasceram das festas de três santos: Santo Antônio, no dia 13, São João Batista, no dia 24, e São Pedro, no dia 29. Por trás das fogueiras e das quadrilhas está a memória do nascimento de João, o precursor.',
    comoViver: 'Reze nesta semana a consagração ao Sagrado Coração e participe de uma festa junina lembrando o santo que ela celebra.',
  },
  7: {
    texto:
      'O mês de julho foi dedicado tradicionalmente ao Preciosíssimo Sangue de Cristo, cuja festa, até 1969, se celebrava no dia 1º. O sangue derramado na cruz é o preço da nossa redenção, e a cada Missa ele se torna presente no cálice.',
    comoViver: 'Na próxima Missa, no momento da elevação do cálice, faça um ato de adoração em silêncio pelo sangue derramado por você.',
  },
  8: {
    texto:
      'No Brasil, agosto é o Mês Vocacional: a cada domingo a Igreja reza por uma vocação, pelos padres, pelos pais, pelos religiosos e pelos leigos e catequistas. No dia 4 se celebra São João Maria Vianney, o Cura d\'Ars, padroeiro dos párocos.',
    comoViver: 'Reze nesta semana pela vocação que Deus lhe deu, perguntando com simplicidade o que Ele espera de você neste momento da vida.',
  },
  9: {
    texto:
      'No Brasil, setembro é o Mês da Bíblia, costume nascido na Igreja do país e que termina no dia 30, festa de São Jerônimo, que traduziu as Escrituras para o latim. São Jerônimo dizia que ignorar as Escrituras é ignorar Cristo.',
    comoViver: 'Comece neste mês a leitura contínua de um livro da Bíblia, um capítulo por dia, começando por um Evangelho.',
  },
  10: {
    texto:
      'Outubro é o mês do Rosário. No dia 7 a Igreja celebra Nossa Senhora do Rosário, festa instituída depois da vitória de Lepanto, em 1571, atribuída à oração do terço, e o papa Leão XIII dedicou o mês inteiro a essa devoção. No Brasil, o dia 12 é a solenidade de Nossa Senhora Aparecida, padroeira do país.',
    comoViver: 'Reze um terço por dia nesta semana, meditando um grupo de mistérios em cada dia.',
  },
  11: {
    texto:
      'Novembro é o mês das almas. Depois de Todos os Santos, a Igreja reza no dia 2 por todos os fiéis defuntos, e durante todo o mês se oferecem orações e Missas pelos que morreram. De 1º a 8 de novembro, quem visita um cemitério e reza pelos falecidos pode lucrar indulgência plenária aplicável a eles, nas condições habituais.',
    comoViver: 'Mande celebrar uma Missa por um falecido da sua família ou visite o cemitério rezando um Pai-Nosso e uma Ave-Maria por cada um.',
  },
}
