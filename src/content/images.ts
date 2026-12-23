import { ART_DEVOCAO_JAN_ABR } from './art/devocao-jan-abr'
import { ART_DEVOCAO_MAI_AGO } from './art/devocao-mai-ago'
import { ART_DEVOCAO_SET_DEZ } from './art/devocao-set-dez'
import { ART_EXTRA_JANEIRO } from './art/extra-janeiro'
import { ART_EXTRA_FEVEREIRO } from './art/extra-fevereiro'
import { ART_EXTRA_MARCO } from './art/extra-marco'
import { ART_EXTRA_ABRIL } from './art/extra-abril'
import { ART_EXTRA_MAIO } from './art/extra-maio'
import { ART_EXTRA_JUNHO } from './art/extra-junho'
import { ART_EXTRA_JULHO } from './art/extra-julho'
import { ART_EXTRA_AGOSTO } from './art/extra-agosto'
import { ART_EXTRA_SETEMBRO } from './art/extra-setembro'
import { ART_EXTRA_OUTUBRO } from './art/extra-outubro'
import { ART_EXTRA_NOVEMBRO } from './art/extra-novembro'
import { ART_EXTRA_DEZEMBRO } from './art/extra-dezembro'
import { ART_JANEIRO } from './art/janeiro'
import { ART_FEVEREIRO } from './art/fevereiro'
import { ART_MARCO } from './art/marco'
import { ART_ABRIL } from './art/abril'
import { ART_MAIO } from './art/maio'
import { ART_JUNHO } from './art/junho'
import { ART_JULHO } from './art/julho'
import { ART_AGOSTO } from './art/agosto'
import { ART_SETEMBRO } from './art/setembro'
import { ART_OUTUBRO } from './art/outubro'
import { ART_NOVEMBRO } from './art/novembro'
import { ART_DEZEMBRO } from './art/dezembro'
import { ART_GRANDES_FESTAS } from './art/grandes-festas'
import { ART_NOVAS } from './art/novas'

export interface ArtImage {
  readonly arquivo: string
  readonly titulo: string
  readonly autor: string
  readonly data: string
  readonly fonte: string
  readonly licenca: string
  readonly posicao?: string
}

const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const DOMINIO_PUBLICO = 'Domínio público'

const CURATED: Readonly<Record<string, ArtImage>> = {
  'nossa-senhora-de-guadalupe': {
    arquivo: '/imagens/nossa-senhora-de-guadalupe.jpg',
    titulo: 'Nossa Senhora de Guadalupe (imagem original na tilma)',
    autor: 'Tilma de São Juan Diego',
    data: '1531',
    fonte: `${COMMONS}1531_Nuestra_Se%C3%B1ora_de_Guadalupe_anagoria.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 8%',
  },
  'imaculada-conceicao': {
    arquivo: '/imagens/imaculada-conceicao.jpg',
    titulo: 'Imaculada Conceição (do Escorial)',
    autor: 'Bartolomé Esteban Murillo',
    data: 'c. 1660–1665',
    fonte: `${COMMONS}Inmaculada_Concepci%C3%B3n_(Murillo,_El_Escorial).jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 5%',
  },
  'santa-luzia': {
    arquivo: '/imagens/santa-luzia.jpg',
    titulo: 'Santa Luzia',
    autor: 'Francesco del Cossa',
    data: 'c. 1473–1474',
    fonte: `${COMMONS}Francesco_del_Cossa,_Saint_Lucy,_c._1473-1474,_NGA_369.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 5%',
  },
  'sao-joao-da-cruz': {
    arquivo: '/imagens/sao-joao-da-cruz.jpg',
    titulo: 'São João da Cruz',
    autor: 'Atribuído a Francisco de Zurbarán',
    data: '1656',
    fonte: `${COMMONS}Zurbar%C3%A1n_(atribuido)-John_of_the_Cross-1656.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 20%',
  },
  'sao-nicolau': {
    arquivo: '/imagens/sao-nicolau.jpg',
    titulo: 'São Nicolau de Bari',
    autor: 'Carlo Crivelli',
    data: '1472',
    fonte: `${COMMONS}Carlo_Crivelli_-_Saint_Nicholas_of_Bari_-_1952.111_-_Cleveland_Museum_of_Art.tiff`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 10%',
  },
  'santo-ambrosio': {
    arquivo: '/imagens/santo-ambrosio.jpg',
    titulo: 'Santo Ambrósio',
    autor: 'Giovanni di Paolo',
    data: 'c. 1465–1470',
    fonte: `${COMMONS}Saint_Ambrose_MET_DT3022.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 20%',
  },
  'sao-francisco-xavier': {
    arquivo: '/imagens/sao-francisco-xavier.jpg',
    titulo: 'São Francisco Xavier',
    autor: 'Miguel Cabrera',
    data: 'século XVIII',
    fonte: 'https://commons.wikimedia.org/wiki/File:Miguel_Cabrera_-_Saint_Francis_Xavier_-_Google_Art_Project.jpg',
    licenca: DOMINIO_PUBLICO,
    posicao: '55% 30%',
  },
  natal: {
    arquivo: '/imagens/natal.jpg',
    titulo: 'Adoração dos pastores',
    autor: 'Bartolomé Esteban Murillo',
    data: 'c. 1646–1650',
    fonte: `${COMMONS}Bartolom%C3%A9_Esteban_Perez_Murillo_-_Adoration_of_the_Shepherds_-_WGA16354.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 55%',
  },
  'santo-estevao': {
    arquivo: '/imagens/santo-estevao.jpg',
    titulo: 'Santo Estêvão',
    autor: 'Giotto',
    data: 'c. 1320–1325',
    fonte: `${COMMONS}Giotto._saint-stephen-1320-25_Florence,_Museo_Horne.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 8%',
  },
  'sao-joao-evangelista': {
    arquivo: '/imagens/sao-joao-evangelista.jpg',
    titulo: 'São João Evangelista em Patmos',
    autor: 'Diego Velázquez',
    data: 'c. 1619–1620',
    fonte: `${COMMONS}Diego_Vel%C3%A1zquez_018_(John_the_Evangelist_from_Patmos).jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 20%',
  },
  'santos-inocentes': {
    arquivo: '/imagens/santos-inocentes.jpg',
    titulo: 'O massacre dos inocentes',
    autor: 'Guido Reni',
    data: '1611',
    fonte: `${COMMONS}Guido_Reni_-_Massacre_of_the_Innocents.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 40%',
  },
  'sagrada-familia': {
    arquivo: '/imagens/sagrada-familia.jpg',
    titulo: 'A Sagrada Família (as duas Trindades)',
    autor: 'Bartolomé Esteban Murillo',
    data: 'c. 1675–1682',
    fonte: `${COMMONS}Bartolom%C3%A9_Esteban_Murillo_-_The_Heavenly_and_Earthly_Trinities,_1675-82.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 70%',
  },
  'santa-maria-mae-de-deus': {
    arquivo: '/imagens/santa-maria-mae-de-deus.jpg',
    titulo: 'Virgem com o Menino',
    autor: 'Giovanni Battista Salvi da Sassoferrato',
    data: 'século XVII',
    fonte: `${COMMONS}Sassoferrato_-_Madonna_and_Child_-_89.25_-_Detroit_Institute_of_Arts.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '40% 30%',
  },
  epifania: {
    arquivo: '/imagens/epifania.jpg',
    titulo: 'Adoração dos Magos',
    autor: 'Diego Velázquez',
    data: '1619',
    fonte: `${COMMONS}Vel%C3%A1zquez_-_Adoraci%C3%B3n_de_los_Reyes_(Museo_del_Prado,_1619).jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 30%',
  },
  'batismo-do-senhor': {
    arquivo: '/imagens/batismo-do-senhor.jpg',
    titulo: 'O Batismo de Cristo',
    autor: 'Piero della Francesca',
    data: 'c. 1450',
    fonte: `${COMMONS}Piero_della_Francesca_-_Battesimo_di_Cristo_(National_Gallery,_London).jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 60%',
  },
  'santo-antao': {
    arquivo: '/imagens/santo-antao.jpg',
    titulo: 'Santo Antão Abade',
    autor: 'Francisco de Zurbarán',
    data: 'c. 1640',
    fonte: `${COMMONS}Francisco_de_Zurbar%C3%A1n_-_St_Anthony_Abbot_-_WGA26064.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 8%',
  },
  'sao-sebastiao': {
    arquivo: '/imagens/sao-sebastiao.jpg',
    titulo: 'São Sebastião',
    autor: 'Andrea Mantegna',
    data: 'c. 1457–1459',
    fonte: `${COMMONS}Andrea_Mantegna,_Kunsthistorisches_Museum_Wien,_Gem%C3%A4ldegalerie_-_Hl._Sebastian_-_GG_301_-_Kunsthistorisches_Museum.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 18%',
  },
  'santa-ines': {
    arquivo: '/imagens/santa-ines.jpg',
    titulo: 'Santa Inês',
    autor: 'Domenichino',
    data: 'c. 1620',
    fonte: `${COMMONS}2872-saint-agnes-domenichino.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 45%',
  },
  'sao-francisco-de-sales': {
    arquivo: '/imagens/sao-francisco-de-sales.jpg',
    titulo: 'Verdadeiro retrato de São Francisco de Sales',
    autor: 'Léonard Gaultier',
    data: '1624',
    fonte: `${COMMONS}Portrait_de_saint_Fran%C3%A7ois_de_Sales,_en_buste,_de_3-4_dirig%C3%A9_%C3%A0_droite_-_estampe_-_btv1b84019311.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '45% 15%',
  },
  'conversao-de-sao-paulo': {
    arquivo: '/imagens/conversao-de-sao-paulo.jpg',
    titulo: 'A conversão de São Paulo a caminho de Damasco',
    autor: 'Caravaggio',
    data: 'c. 1600–1601',
    fonte: `${COMMONS}Conversion_on_the_Way_to_Damascus-Caravaggio_(c.1600-1).jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 100%',
  },
  'sao-tomas-de-aquino': {
    arquivo: '/imagens/sao-tomas-de-aquino.jpg',
    titulo: 'São Tomás de Aquino',
    autor: 'Carlo Crivelli',
    data: '1476',
    fonte: `${COMMONS}Saint_Thomas_Aquinas_(Crivelli,_15th-century).jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 8%',
  },
  'sao-joao-bosco': {
    arquivo: '/imagens/sao-joao-bosco.jpg',
    titulo: 'São João Bosco em Turim',
    autor: 'Atribuída a Carlo Felice Deasti',
    data: '1880',
    fonte: `${COMMONS}Don_Bosco_@_Torino,_1880_(original).jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 20%',
  },
  'apresentacao-do-senhor': {
    arquivo: '/imagens/apresentacao-do-senhor.jpg',
    titulo: 'Apresentação de Jesus no Templo',
    autor: 'Fra Angelico',
    data: 'c. 1439–1443',
    fonte: `${COMMONS}Presentation_of_Jesus_at_the_Temple_by_Fra_Angelico_(San_Marco_Cell_10).jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 50%',
  },
  advento: {
    arquivo: '/imagens/advento.jpg',
    titulo: 'A Anunciação',
    autor: 'Bartolomé Esteban Murillo',
    data: 'c. 1660',
    fonte: `${COMMONS}Bartolom%C3%A9_Esteban_Perez_Murillo_-_Annunciation_-_WGA16375.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '60% 50%',
  },
  'pedro-e-paulo': {
    arquivo: '/imagens/pedro-e-paulo.jpg',
    titulo: 'São Pedro e São Paulo',
    autor: 'El Greco',
    data: 'c. 1590–1600',
    fonte: `${COMMONS}El_Greco_-_Saint_Peter_and_Saint_Paul_-_Google_Art_Project.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 20%',
  },
  'santo-antonio': {
    arquivo: '/imagens/santo-antonio.jpg',
    titulo: 'Santo Antônio de Pádua',
    autor: 'Francisco de Zurbarán',
    data: 'c. 1627–1630',
    fonte: `${COMMONS}Francisco_de_Zurbar%C3%A1n_-_Sto_Antonio_de_Padua.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 15%',
  },
  'sao-jose': {
    arquivo: '/imagens/sao-jose.jpg',
    titulo: 'São José com o Menino Jesus',
    autor: 'Guido Reni',
    data: 'c. 1640',
    fonte: `${COMMONS}Guido_Reni_-_Saint_Joseph_and_the_Christ_Child_-_Google_Art_Project.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 40%',
  },
}

export const IMAGES: Readonly<Record<string, ArtImage>> = {
  ...ART_JANEIRO,
  ...ART_FEVEREIRO,
  ...ART_MARCO,
  ...ART_ABRIL,
  ...ART_MAIO,
  ...ART_JUNHO,
  ...ART_JULHO,
  ...ART_AGOSTO,
  ...ART_SETEMBRO,
  ...ART_OUTUBRO,
  ...ART_NOVEMBRO,
  ...ART_DEZEMBRO,
  ...ART_EXTRA_JANEIRO,
  ...ART_EXTRA_FEVEREIRO,
  ...ART_EXTRA_MARCO,
  ...ART_EXTRA_ABRIL,
  ...ART_EXTRA_MAIO,
  ...ART_EXTRA_JUNHO,
  ...ART_EXTRA_JULHO,
  ...ART_EXTRA_AGOSTO,
  ...ART_EXTRA_SETEMBRO,
  ...ART_EXTRA_OUTUBRO,
  ...ART_EXTRA_NOVEMBRO,
  ...ART_EXTRA_DEZEMBRO,
  ...ART_DEVOCAO_JAN_ABR,
  ...ART_NOVAS,
  ...ART_DEVOCAO_MAI_AGO,
  ...ART_DEVOCAO_SET_DEZ,
  ...ART_GRANDES_FESTAS,
  ...CURATED,
}
