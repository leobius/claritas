import type { ArtImage } from '../images'

const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const DOMINIO_PUBLICO = 'Domínio público'

export const ART_JUNHO: Readonly<Record<string, ArtImage>> = {
  'jose-de-anchieta': {
    arquivo: '/imagens/jose-de-anchieta.jpg',
    titulo: 'Retrato do Padre José de Anchieta',
    autor: 'Benedito Calixto',
    data: '1902',
    fonte: `${COMMONS}Benedito_Calixto_de_Jesus_-_Retrato_do_Padre_Jos%C3%A9_de_Anchieta,_Acervo_do_Museu_Paulista_da_USP.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 15%',
  },
  'sao-luis-gonzaga': {
    arquivo: '/imagens/sao-luis-gonzaga.jpg',
    titulo: 'A vocação de São Luís Gonzaga',
    autor: 'Guercino',
    data: '1650',
    fonte: `${COMMONS}The_Vocation_of_Saint_Aloysius_Gonzaga.PNG`,
    licenca: DOMINIO_PUBLICO,
    posicao: '60% 50%',
  },
  'natividade-de-sao-joao-batista': {
    arquivo: '/imagens/natividade-de-sao-joao-batista.jpg',
    titulo: 'Nascimento de São João Batista',
    autor: 'Domenico Ghirlandaio',
    data: 'c. 1486–1490',
    fonte: `${COMMONS}Birth_of_St_John_the_Baptist.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '20% 40%',
  },
  'imaculado-coracao': {
    arquivo: '/imagens/imaculado-coracao.jpg',
    titulo: 'O Coração de Maria',
    autor: 'Juan Patricio Morlete Ruiz',
    data: 'século XVIII',
    fonte: `${COMMONS}Juan_Patricio_Morlete_Ruiz_-_The_Heart_of_Mary_-_Google_Art_Project.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 22%',
  },
  'tomas-more-e-joao-fisher': {
    arquivo: '/imagens/tomas-more-e-joao-fisher.jpg',
    titulo: 'São Tomás More',
    autor: 'Hans Holbein, o Jovem',
    data: '1527',
    fonte: `${COMMONS}Hans_Holbein,_the_Younger_-_Sir_Thomas_More_-_Google_Art_Project.jpg`,
    licenca: DOMINIO_PUBLICO,
    posicao: '50% 22%',
  },
}
