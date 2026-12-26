import type { GuidedPath } from '../types'

const path: GuidedPath = {
  id: 'meu-lugar',
  titulo: 'Achar o meu lugar',
  chamada: 'Não quero só assistir. Onde eu entro?',
  abertura: {
    titulo: 'Quase sempre é num grupo que se fazem amigos.',
    texto: 'Vicentinos, Legião de Maria, coral, Apostolado da Oração. Muitos já reuniam jovens antes de 1960, e estão aí até hoje. Veja qual combina com você e pergunte se há na sua paróquia.',
    cena: 'povo',
  },
  passos: [
    {
      titulo: 'Grupo de jovens',
      texto:
        'Gente da sua idade que se encontra para rezar, conversar sobre a fé e fazer algo pelos outros. Cada paróquia tem o seu jeito. Se o primeiro encontro não for a sua cara, dê mais uma chance, ou conheça outro.',
      dizer: 'Oi, eu queria conhecer o grupo. Posso ir no próximo encontro?',
      cena: 'saida',
    },
    {
      titulo: 'Servir no altar',
      texto:
        'Coroinhas e acólitos ajudam o padre na Missa: a cruz, as velas, o pão e o vinho passam pelas mãos deles. A idade e a preparação mudam de uma diocese para outra. Pergunte a quem cuida do grupo.',
      nota: 'O Concílio Vaticano II diz que quem ajuda no altar, quem lê e quem canta exerce "um autêntico ministério litúrgico".',
      cena: 'altar',
    },
    {
      titulo: 'Cantar ou tocar',
      texto: 'O coral reza cantando e ajuda os outros a rezar. Voz bonita ajuda, ensaio ajuda mais. Se você toca um instrumento, conte isso a quem cuida da música.',
      dizer: 'Eu toco violão. Vocês precisam de alguém?',
      veja: { rotulo: 'Ouvir os cantos litúrgicos', leva: { tipo: 'pagina', page: { kind: 'tema', id: 'canto' } } },
      cena: 'leitura',
    },
    {
      titulo: 'Visitar quem precisa',
      texto:
        'Os vicentinos se reúnem toda semana, rezam e visitam famílias pobres, idosos e doentes. Começou em 1833, em Paris, com seis universitários e um amigo mais velho. Um deles, Frederico Ozanam, tinha 20 anos.',
      nota: 'O nome inteiro é Sociedade de São Vicente de Paulo. Está no Brasil desde 1872 e recebe crianças, jovens e adultos.',
      cena: 'porta',
    },
    {
      titulo: 'Levar Maria a quem está só',
      texto:
        'A Legião de Maria junta a oração e a visita: uma reunião por semana e, depois, a casa de um idoso, de um doente ou de alguém de luto. Quem tem menos de 18 anos entra num grupo juvenil.',
      nota: 'Nasceu na Irlanda em 1921 e chegou ao Brasil em 1951. Quem não pode ir às reuniões ajuda com a oração, como membro auxiliar.',
      cena: 'nave',
    },
    {
      titulo: 'Consagrar-se a Nossa Senhora',
      texto:
        'As Congregações Marianas começaram em 1563, com estudantes de um colégio em Roma. Reúnem leigos consagrados a Nossa Senhora, com um lema curto: "Em tudo amar e servir". No Brasil, existem desde 1584.',
      cena: 'lamparina',
    },
    {
      titulo: 'Rezar com o Papa todo mês',
      texto:
        'No Apostolado da Oração, cada um oferece o dia a Deus de manhã, pela intenção que o Papa escolhe para o mês, e à noite olha como foi. O ramo dos jovens é o MEJ, Movimento Eucarístico Jovem.',
      nota: 'Pergunte em casa: talvez alguém da sua família já tenha sido do Apostolado. No Brasil, ele existe desde 1867.',
      cena: 'sacrario',
    },
    {
      titulo: 'Não tem nada para a minha idade',
      texto:
        'Numa pesquisa da CNBB com jovens, mais da metade dos que estavam fora de um grupo disse isso. Pergunte também na paróquia vizinha. Ou chame dois amigos e peça ao padre um dia e um lugar.',
      dizer: 'Padre, somos três. Podemos rezar o terço aqui uma vez por semana?',
      nota: '"Onde dois ou três estão reunidos em meu nome, aí estou eu no meio deles", disse Jesus (Mt 18,20).',
      cena: 'banco',
    },
    {
      titulo: 'Dá para começar hoje',
      texto:
        'Dar de comer a quem tem fome, visitar um doente, consolar, perdoar, rezar pelos vivos e pelos mortos. São as obras de misericórdia. Há catorze, sete para o corpo e sete para a alma, e nenhuma pede inscrição.',
      veja: { rotulo: 'Rezar por alguém', leva: { tipo: 'pagina', page: { kind: 'pessoas' } } },
      cena: 'noite',
    },
  ],
  fim: {
    titulo: 'Vá uma vez e veja.',
    texto: 'Um encontro não prende ninguém. Se for o seu lugar, você vai querer voltar. Se não for, há outros.',
    acoes: [
      { rotulo: 'Guardar minha paróquia', leva: { tipo: 'pagina', page: { kind: 'paroquia' } } },
      { rotulo: 'Rezar junto', leva: { tipo: 'pagina', page: { kind: 'junto' } } },
      { rotulo: 'Já vou há um tempo', leva: { tipo: 'caminho', id: 'um-mes-depois' } },
    ],
  },
  fontes: [
    'Evangelho de São Mateus 18,20, na Bíblia Ave-Maria.',
    'Concílio Vaticano II, Sacrosanctum concilium (1963), nn. 29, 114 e 118 (vatican.va).',
    'CNBB, Estudo 103, Pastoral Juvenil no Brasil: os grupos que reuniam jovens antes da década de 1960.',
    'CNBB, pesquisa sobre a evangelização da juventude (2025), com 11.498 respostas. Ouviu sobretudo quem já participa: 55,3% dos que estão fora de um grupo dizem que falta um para a sua idade ou momento de vida.',
    'Sociedade de São Vicente de Paulo no Brasil, quem somos, e Regra (2023), arts. 25, 26, 32, 123 e 125 (ssvpbrasil.org.br).',
    'Legião de Maria, Senatus do Rio de Janeiro (legiaodemaria.org.br), e manual oficial, cap. 36, sobre os grupos juvenis.',
    'Confederação Nacional das Congregações Marianas do Brasil, história (cncmb.org.br).',
    'Apostolado da Oração, Rede Mundial de Oração do Papa no Brasil, quem somos e história (aomej.org.br), e Movimento Eucarístico Jovem (popesprayer.va).',
    'Catecismo da Igreja Católica, n. 2447, e Compêndio do Catecismo, fórmulas de doutrina católica: as obras de misericórdia.',
  ],
}

export default path
