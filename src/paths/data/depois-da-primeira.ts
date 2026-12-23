import type { GuidedPath } from '../types'

const path: GuidedPath = {
  id: 'depois-da-primeira',
  titulo: 'Fui. E agora?',
  chamada: 'Não entendi metade. E ninguém falou comigo.',
  abertura: {
    titulo: 'Que bom que você foi.',
    texto: 'Talvez tenha sido bonito, talvez estranho, talvez as duas coisas. Quase todo mundo se perde nas primeiras Missas. Passa.',
    cena: 'saida',
  },
  passos: [
    {
      titulo: 'Não entendi quase nada',
      texto:
        'É normal. Ninguém entende tudo na primeira vez, nem na centésima. Leve para casa uma frase do Evangelho, a leitura sobre Jesus que todos ouvem de pé. Uma basta. Se nenhuma ficou, tudo bem: no próximo Domingo tem outra.',
      nota: 'Até Maria e José, uma vez, não entenderam o que Jesus disse. E Maria guardou tudo no coração (Lc 2,50-51).',
      cena: 'leitura',
    },
    {
      titulo: 'Ninguém falou comigo',
      texto:
        'Se ninguém falou com você na primeira, volte. Talvez não tenham notado que era a sua primeira vez. Vá no próximo Domingo, de preferência no mesmo horário: os rostos vão ficando conhecidos. Na saída, se quiser, puxe você a conversa.',
      dizer: 'Oi. É a minha segunda vez aqui.',
      nota: 'Os católicos vão todo Domingo, o dia em que Jesus venceu a morte e ressuscitou. A Missa de sábado, no fim do dia, também vale, e ajuda quem trabalha no Domingo.',
      cena: 'banco',
    },
    {
      titulo: 'Como eu conheço gente lá?',
      texto:
        'Muitas paróquias têm grupo de jovens, música, gente que visita doentes e catequese, os encontros para conhecer a fé. Pergunte depois da Missa ou na secretaria, a sala onde a paróquia atende. Sempre falta alguém para carregar cadeira.',
      dizer: 'Oi, comecei a vir à Missa. Tem grupo de jovens aqui?',
      nota: 'Se você tem menos de 18, conte em casa, ou a outro adulto em quem você confia, e vá com alguém. Nenhum encontro desses precisa ser a sós ou em segredo.',
      cena: 'povo',
    },
    {
      titulo: 'Passei da idade para a catequese?',
      texto:
        'Não. Para o Batismo, a Primeira Comunhão e a Crisma, que completa o Batismo, não há idade máxima. Existem turmas de jovens e de adultos. Fale com o padre ou com a secretaria. Se trabalha ou estuda à noite, diga os seus horários.',
      dizer: 'Quero aprender desde o começo. Tem turma para a minha idade?',
      nota: 'Enquanto isso, continue indo à Missa. Se ainda não fez a Primeira Comunhão na Igreja Católica, na hora de comungar fique no banco e reze. Muita gente fica, por muitos motivos.',
      cena: 'altar',
    },
    {
      titulo: 'E se a vontade passar?',
      texto:
        'Acontece. Você falta um Domingo, depois outro. Quando perceber, volte. Entre e sente no lugar de sempre, sem explicar nada a ninguém. Se você já comungava e não foi doença nem outro motivo sério, confesse-se antes de comungar.',
      nota: 'O papa Francisco escreveu aos jovens, falando de Jesus: "Por mais que te possas afastar, junto de ti está o Ressuscitado, que te chama e espera por ti para recomeçar."',
      veja: { rotulo: 'Guardar minha paróquia', leva: { tipo: 'pagina', page: { kind: 'paroquia' } } },
      cena: 'porta',
    },
    {
      titulo: 'E de segunda a sábado?',
      texto:
        'Dois minutos bastam para começar. Antes de dormir, conte a Deus como foi o dia, mesmo que tenha sido ruim. Se lembrar de uma coisa boa, agradeça. Use as suas palavras. No Domingo, você já chega conversando.',
      dizer: 'Jesus, hoje foi assim. Fica comigo, já é noite.',
      nota: 'Se apertar a saudade de alguém, conte isso também. Depois, deixe o dia com Deus. Pode dormir. Ele não dorme (Sl 121(120),4).',
      cena: 'noite',
    },
  ],
  fim: {
    titulo: 'Até Domingo.',
    texto: 'Jesus ama você, deu a vida por você e está ao seu lado todos os dias. De segunda a sábado também.',
    acoes: [
      { rotulo: 'Começar a rezar', leva: { tipo: 'caminho', id: 'comecar-a-rezar' } },
      { rotulo: 'Batismo, Comunhão e Crisma', leva: { tipo: 'caminho', id: 'quero-ser-batizado' } },
      { rotulo: 'Pedir companhia', leva: { tipo: 'convite', id: 'pedir-companhia' } },
    ],
  },
  fontes: [
    'Evangelho de São Lucas 2,41-51 e Salmo 121(120), na Bíblia Ave-Maria, conferidos com a Nova Vulgata.',
    'Catecismo da Igreja Católica, n. 534 (Maria e José não compreenderam), nn. 1247 a 1249, 1285, 1304, 1306, 1385, 1389 e 1457 (Batismo, Crisma, comunhão e confissão), nn. 2174 a 2181 (o Domingo e a paróquia) e nn. 2559, 2560 e 2697 (a oração).',
    'Código de Direito Canônico, câns. 864, 889 e 912 (Batismo, Crisma e comunhão, sem idade máxima), 528 e 529 (o pároco e a acolhida) e 1247 e 1248 (o Domingo e a Missa da véspera).',
    'Instrução Geral sobre o Missal Romano, nn. 43 e 60 (o Evangelho se ouve de pé), texto em inglês em vatican.va.',
    'Papa Francisco, Christus vivit (2019), n. 2 (a frase citada) e nn. 218 a 220 (os jovens e a comunidade).',
    'Papa Francisco, Evangelii gaudium (2013), n. 164 (Jesus Cristo ama você, deu a vida e vive ao seu lado).',
  ],
}

export default path
