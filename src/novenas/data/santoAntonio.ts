import { NOVENA_ART } from '../art'
import type { Novena } from '../types'

export const TREZENA_SANTO_ANTONIO: Novena = {
  id: 'trezena-santo-antonio',
  titulo: 'Trezena de Santo Antônio',
  santos: ['santo-antonio'],
  dias: 13,
  cor: '#8a5a2b',
  simbolo: 'lirio',
  gancho: 'Treze dias, porque ele morreu num dia 13. No Brasil, é ela que abre as festas de junho.',
  resumo: 'De 1º a 13 de junho, com o "Se milagres desejais", cantado há oito séculos para o santo.',
  epoca: { tipo: 'fixa', inicio: '06-01', festa: '06-13' },
  quando: 'De 1º a 13 de junho: o último dia já é o da festa. Há quem reze em treze terças-feiras, porque ele foi sepultado numa terça.',
  motivo: 'Costume tradicional: a trezena de Santo Antônio, rezada no Brasil desde os tempos da colônia. Simpatias com a imagem não fazem parte dela.',
  historia: [
    { quando: '1233', texto: 'Dois anos depois da morte de Antônio, o frade Julião de Espira compõe o responsório "Se milagres desejais", cantado até hoje, toda terça, na Basílica dele em Pádua.' },
    { quando: '1617', texto: 'Conta-se que, em Bolonha, o santo pediu a uma pessoa devota nove terças-feiras de oração. O povo aumentou para treze, em memória do 13 de junho.' },
    { quando: '1683', texto: 'No Rio de Janeiro, a trezena pede a volta do navio do governador, que parecia perdido. Ele entra no porto bem no dia 13 de junho.' },
    { quando: 'Século XVIII', texto: 'Uma partitura guardada em Mariana, em Minas Gerais, traz a trezena para coro e violinos. O centro dela é o mesmo responsório que você reza aqui.' },
    { quando: '1º de março de 1898', texto: 'O Papa Leão XIII concede indulgência a quem reza em honra de Santo Antônio nas terças-feiras seguidas da devoção.' },
  ],
  sinal: {
    titulo: 'O lírio e o pão',
    texto: 'O lírio é sinal de pureza. O pão lembra a caridade de Antônio com quem passava fome, e ainda hoje é bento e repartido nas Igrejas no dia dele. O Menino Jesus lembra a visão que ele teve em Camposampiero, perto de Pádua.',
  },
  imagens: NOVENA_ART['trezena-santo-antonio'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    {
      tipo: 'oracao',
      titulo: 'Se milagres desejais',
      texto: [
        'Se milagres desejais\nRecorrei a Santo Antônio,\nVereis fugir o demônio\nE as tentações infernais.',
        'Pela sua intercessão\nFoge a peste, o erro, a morte;\nO fraco torna-se forte\nE torna-se o enfermo são.',
        'Recupera-se o perdido,\nRompe-se a dura prisão,\nE no auge do furacão\nCede o mar embravecido.',
        'Todos os males humanos\nSe moderam, se retiram;\nDigam-no aqueles que o viram:\nE digam-no os Paduanos.',
        'Glória ao Pai e ao Filho e ao Espírito Santo.',
      ],
      arte: 'cena',
    },
    {
      tipo: 'oracao',
      titulo: 'Oremos',
      texto: [
        'Rogai por nós, bem-aventurado Antônio. Para que sejamos dignos das promessas de Cristo.',
        'Ó Deus, nós vos suplicamos que se alegre a vossa Igreja com a solenidade votiva do bem-aventurado Antônio, vosso confessor, para que, fortalecida sempre com os espirituais auxílios, mereça gozar os prazeres eternos. Por nosso Senhor Jesus Cristo. Amém.',
      ],
    },
    { tipo: 'pedido', texto: 'Diga aqui a graça que você pede.', arte: 'simbolo' },
    { tipo: 'conhecida', oracao: 'gloria-ao-pai', vezes: 3, arte: 'simbolo' },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  fontes: [
    'Responsório de frei Julião de Espira, século XIII, em português no devocionário Chave do Céu, do Pe. Antonio Weber, S.J., 7ª edição, Porto Alegre, 1934, p. 142 e 143. Só a grafia foi atualizada.',
    'O lugar de pedir a graça e os três Glórias vêm do Pequeno Manual de Doutrina Cristã e Piedade, do Pe. Oliveiros de Jesus Reis, Braga, 1979.',
  ],
}
