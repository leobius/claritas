export interface SampleRequest {
  readonly texto: string
  readonly nome: string
  readonly semNome?: boolean
  readonly horas: number
  readonly coracoes: number
  readonly oracoes: number
  readonly comentarios?: readonly { readonly nome: string; readonly texto: string }[]
}

export const SAMPLE_REQUESTS: readonly SampleRequest[] = [
  {
    texto: 'Rezem por mim, preciso de um emprego.',
    nome: 'Marina',
    horas: 1,
    coracoes: 4,
    oracoes: 12,
    comentarios: [
      { nome: 'João', texto: 'Rezei uma Ave-Maria por você agora.' },
      { nome: 'Clara', texto: 'São José, que cuidou da casa dele com o trabalho, interceda por você.' },
    ],
  },
  { texto: 'Rezem pela minha avó, que está doente.', nome: 'Pedro', horas: 3, coracoes: 9, oracoes: 21, comentarios: [{ nome: 'Lúcia', texto: 'Coloquei a sua avó no meu terço de hoje.' }] },
  { texto: 'Meus pais estão brigando muito. Peço oração pela minha casa.', nome: 'Rafael', semNome: true, horas: 5, coracoes: 15, oracoes: 30 },
  { texto: 'Vou fazer a primeira comunhão no domingo. Rezem para eu chegar com o coração pronto.', nome: 'Beatriz', horas: 8, coracoes: 18, oracoes: 16 },
  { texto: 'Pelo descanso da alma do meu avô.', nome: 'Tiago', horas: 12, coracoes: 7, oracoes: 25 },
  { texto: 'Estou longe da Igreja há anos e quero voltar. Rezem para eu ter coragem de me confessar.', nome: 'Helena', semNome: true, horas: 20, coracoes: 22, oracoes: 41 },
  { texto: 'Tenho prova na semana que vem e a ansiedade está grande. Conto com a oração de vocês.', nome: 'Lucas', horas: 26, coracoes: 3, oracoes: 9 },
  { texto: 'Agradeço a Deus: minha mãe saiu do hospital. Obrigada a quem rezou.', nome: 'Ana', horas: 30, coracoes: 34, oracoes: 12 },
  { texto: 'Por um amigo que está lutando contra o vício.', nome: 'Mateus', horas: 40, coracoes: 6, oracoes: 18 },
  { texto: 'Rezem pelos jovens da minha turma de Crisma.', nome: 'Sofia', horas: 50, coracoes: 5, oracoes: 11 },
  { texto: 'Minha irmã está grávida. Peço pela saúde dela e do bebê.', nome: 'Gabriel', horas: 60, coracoes: 12, oracoes: 20 },
  { texto: 'Rezem para eu entender o que Deus quer da minha vida.', nome: 'Isabel', horas: 72, coracoes: 8, oracoes: 14 },
  { texto: 'Pelo meu pai, que está sem trabalho desde outubro.', nome: 'Daniel', horas: 90, coracoes: 6, oracoes: 17 },
  { texto: 'Mudei de cidade e me sinto só. Peço oração para fazer bons amigos.', nome: 'Laura', horas: 110, coracoes: 10, oracoes: 13 },
  { texto: 'Pela cirurgia da minha tia, na quinta-feira.', nome: 'Paulo', horas: 130, coracoes: 4, oracoes: 19 },
  { texto: 'Perdi um amigo este mês. Rezem por ele e pela família.', nome: 'Teresa', horas: 150, coracoes: 16, oracoes: 28 },
  { texto: 'Rezem para eu perdoar uma pessoa que me magoou.', nome: 'Bruno', semNome: true, horas: 170, coracoes: 9, oracoes: 15 },
  { texto: 'Pelas crianças do catecismo e por quem ensina.', nome: 'Rita', horas: 190, coracoes: 7, oracoes: 8 },
  { texto: 'Meu casamento é em janeiro. Peço que rezem por nós dois.', nome: 'Carolina', horas: 210, coracoes: 14, oracoes: 10 },
  { texto: 'Pelo meu irmão, que deixou de acreditar.', nome: 'André', horas: 240, coracoes: 5, oracoes: 16 },
  { texto: 'Rezem pelos doentes que não têm visita.', nome: 'Cecília', horas: 280, coracoes: 11, oracoes: 22 },
  { texto: 'Comecei a rezar o terço. Peço oração para continuar.', nome: 'Miguel', horas: 320, coracoes: 13, oracoes: 9 },
  { texto: 'Pela paz na minha rua.', nome: 'Vitória', horas: 400, coracoes: 6, oracoes: 7 },
]
