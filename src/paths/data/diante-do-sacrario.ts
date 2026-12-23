import type { GuidedPath } from '../types'

const path: GuidedPath = {
  id: 'diante-do-sacrario',
  titulo: 'Quinze minutos com Jesus',
  chamada: 'Uma visita à Igreja, fora da hora da Missa.',
  abertura: {
    titulo: 'Quando a Missa acaba, Jesus fica',
    texto:
      'Este caminho é para fazer lá, na Igreja. Aqui é só o mapa. Qualquer pessoa pode entrar. Porta fechada? Tente meia hora antes de uma Missa. Se você é menor de idade, vá com alguém de confiança.',
    cena: 'nave',
  },
  passos: [
    {
      titulo: 'Procure a luz acesa',
      texto:
        'Perto do altar, ou numa capela ao lado, há uma lâmpada pequena, em geral vermelha. Junto dela está o sacrário, a caixinha, quase sempre dourada, onde fica guardado o pão consagrado. A luz avisa: Jesus está ali.',
      nota: 'Ainda parece pão, mas já não é. A Igreja crê que, na Missa, ele se torna o próprio Jesus, vivo. Não achou a luz? Pergunte a alguém que esteja arrumando a Igreja.',
      cena: 'lamparina',
    },
    {
      titulo: 'Cumprimente',
      texto: 'O joelho direito vai até o chão e volta. É um jeito de adorar: Jesus é Deus, e está ali. Se não puder, incline o corpo. Depois escolha um banco de onde dê para ver a luz e sente, ou fique de joelhos. Se ainda não acredita, só sente.',
      dizer: 'Jesus, eu vim. É a minha primeira vez.',
      nota: 'Em alguns dias, o pão consagrado fica à vista, sobre o altar, numa peça dourada que lembra um sol. É a adoração ao Santíssimo, e o caminho é o mesmo.',
      cena: 'sacrario',
    },
    {
      titulo: 'Fale como a um amigo',
      texto:
        'Conte como foi a semana. Peça, agradeça, pergunte. Falando baixo ou em pensamento, com as suas palavras. Para Santa Teresa de Ávila, rezar é isto: amizade com quem sabemos que nos ama.',
      dizer: 'Jesus, eu queria te contar uma coisa.',
      cena: 'banco',
    },
    {
      titulo: 'Escute',
      texto:
        'Leia devagar, duas vezes, uma linha do Evangelho, a parte da Bíblia que conta a vida de Jesus. Depois fique em silêncio com ela. Não espere uma voz nem um sinal: nessas palavras, é Deus quem fala.',
      nota: 'Leve esta num papel, ou no telefone sem som: "Vinde a mim todos vós que estais cansados e fatigados sob o peso dos vossos fardos, e eu vos darei descanso" (Mt 11,28).',
      cena: 'nave',
    },
    {
      titulo: 'Quando a cabeça não para',
      texto:
        'Vai aparecer a prova, a fome, a mensagem que você não respondeu. Se for um pensamento ruim, que veio sem você querer, não é culpa sua. Quando perceber, volte, sem briga, quantas vezes for preciso. Voltar também é rezar.',
      nota: 'Um camponês de Ars, na França, explicou assim a sua oração diante do sacrário: "Eu olho para Ele e Ele olha para mim" (Catecismo, n. 2715).',
      cena: 'sacrario',
    },
    {
      titulo: 'Antes de ir, diga um nome',
      texto: 'Agradeça por uma coisa só. Depois diga baixinho o nome de alguém, mesmo que já tenha morrido, e deixe essa pessoa com Jesus. Na saída, dobre o joelho outra vez.',
      dizer: 'Jesus, eu te agradeço por hoje. Cuida da Ana.',
      nota: 'Santa Mônica era a mãe de Santo Agostinho, que passou anos longe da fé. Mônica rezou mais de quinze anos por Agostinho. Por quem você reza?',
      cena: 'porta',
    },
  ],
  fim: {
    titulo: 'Ele continua ali',
    texto: 'Volte quando quiser, nem que seja por cinco minutos. E vá à Missa num Domingo: é nela que o pão se torna o Corpo de Jesus. Há lugar para você, mesmo que ainda não receba a comunhão.',
    acoes: [
      { rotulo: 'Ver como dobrar o joelho', leva: { tipo: 'aba', tab: 'aprender', parte: 'gestos' } },
      { rotulo: 'Ir à Missa pela primeira vez', leva: { tipo: 'caminho', id: 'primeira-vez' } },
      { rotulo: 'Começar a rezar', leva: { tipo: 'caminho', id: 'comecar-a-rezar' } },
    ],
  },
  fontes: [
    'Catecismo da Igreja Católica, nn. 958 (rezar por quem já morreu), 1373 a 1381 e 1418 (Jesus na Eucaristia), 1734 e 1735 (a culpa depende de querer), 2653 (Deus fala na Palavra), 2709, 2715 a 2717 (olhar, escuta e silêncio) e 2729 (distrações) (vatican.va).',
    'Código de Direito Canônico, câns. 937 (a Igreja aberta algumas horas por dia), 938, 940 (a lâmpada) e 941 (vatican.va).',
    'Instrução Geral do Missal Romano, nn. 274 (genuflexão) e 314 a 316 (sacrário e lâmpada), nas versões italiana e espanhola (vatican.va).',
    'Cerimonial dos Bispos, nn. 69 e 71, na versão italiana: a saudação a Jesus ao entrar na Igreja.',
    'Congregação para o Culto Divino, Diretório sobre a piedade popular e a liturgia (2001), nn. 164 e 165, na versão inglesa: a visita, a Palavra e o silêncio (vatican.va).',
    'João Paulo II, Ecclesia de Eucharistia (2003), n. 25 (vatican.va).',
    'Papa Francisco, Christus vivit (2019), nn. 154, 155 e 224 (vatican.va).',
    'Bíblia: Mt 11,28, na tradução lida nas Missas no Brasil (Vatican News, Palavra do dia de 16 de julho de 2026).',
    'Santa Mônica: Catholic Encyclopedia, St. Monica, que conta dezessete anos (newadvent.org).',
  ],
}

export default path
