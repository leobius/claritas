import type { ArtImage } from '../images'

const DOMINIO_PUBLICO = 'Domínio público'

export const ART_EXTRA_FEVEREIRO: Readonly<Record<string, ArtImage>> = {
  'santo-oscar': {
    arquivo: '/imagens/santo-oscar.jpg',
    titulo: 'Santo Oscar (Anscário) com a Igreja de Hamburgo nas mãos',
    autor: 'Hans Bornemann',
    data: '1457',
    fonte: 'https://commons.wikimedia.org/wiki/File:Bornemann%2C_Hans_-_Ansgar.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '49% 29%',
  },
  'sao-jeronimo-emiliani': {
    arquivo: '/imagens/sao-jeronimo-emiliani.jpg',
    titulo: 'São Jerônimo Emiliani',
    autor: 'Giandomenico Tiepolo',
    data: 'século XVIII',
    fonte: 'https://commons.wikimedia.org/wiki/File:Ca%27_Rezzonico_-_Cappella_di_Zianigo_-_San_Girolamo_Miani_-_Giandomenico_Tiepolo.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '55% 30%',
  },
  'cirilo-e-metodio': {
    arquivo: '/imagens/cirilo-e-metodio.jpg',
    titulo: 'São Cirilo e São Metódio',
    autor: 'Jan Matejko',
    data: '1885',
    fonte: 'https://commons.wikimedia.org/wiki/File:Jan_Matejko_Cyryl_Metody.jpg',
    licenca: 'CC BY-SA 4.0, foto de Markéta Ondrušková',
    posicao: '55% 30%',
  },
  'sao-pedro-damiao': {
    arquivo: '/imagens/sao-pedro-damiao.jpg',
    titulo: 'São Pedro Damião',
    autor: 'Andrea Barbiani',
    data: 'século XVIII',
    fonte: 'https://commons.wikimedia.org/wiki/File:Pierodamiani2.JPG',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 30%',
  },
  'sao-policarpo': {
    arquivo: '/imagens/sao-policarpo.jpg',
    titulo: 'Martírio de São Policarpo (Menológio de Basílio II)',
    autor: 'Iluminadores do Menológio de Basílio II',
    data: 'c. 985',
    fonte: 'https://commons.wikimedia.org/wiki/File:Polycarp_of_Smyrna,_Menologion_of_Basil_II.png',
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 50%',
  },
}
