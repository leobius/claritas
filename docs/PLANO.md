# Plano do Missário

Escrito em 12 de dezembro de 2026, depois da primeira entrega (calendário e cartão do dia). Este documento diz o que falta, em que ordem e por quê.

## Princípio do conteúdo

O app existe para resgatar a tradição. Cada texto parte das fontes mais antigas e originais, e cada página de santo lista as suas fontes. Separar sempre três coisas: o que a Igreja ensina, o que a tradição conta e o que estudiosos afirmam. Nada de exagero nem de lenda apresentada como fato.

Fontes de referência, por assunto:

- **Vidas de santos:** Martirológio Romano; *Legenda Áurea* de Jacopo de Varazze (século XIII, para as tradições antigas, sempre indicando que é tradição); *Vidas dos Santos* de Alban Butler; as atas dos mártires; os escritos dos próprios santos; os documentos de canonização (vatican.va).
- **Aparições marianas:** os relatos originais (Guadalupe: *Nican Mopohua*; Lourdes: os depoimentos de Bernadette; Fátima: as *Memórias* da Irmã Lúcia; Aparecida: o relato do padre José Alves Vilela, de 1743, e o do padre João de Morais e Aguiar, de 1757).
- **Missa e catequese:** Catecismo Romano (de Trento), Catecismo da Igreja Católica, Instrução Geral do Missal Romano, *O Espírito da Liturgia* (Ratzinger), Dom Prosper Guéranger (*O Ano Litúrgico*).
- **Costumes do Brasil:** devoções populares registradas (festas juninas, Folia de Reis, Corpus Christi com tapetes, Semana Santa nas cidades históricas).
- **Calendário de referência:** o "Ordo Doméstica" enviado pelo autor serve para conferir santos e costumes de cada dia. Os textos e as imagens dele não são copiados (é produto licenciado para uso pessoal).

## Seções

1. **Calendário** (feito): o cartão do dia leva à página do santo quando ela existe.
2. **Santos** (começado): história, milagres, como reconhecer a imagem, padroado, oração e fontes. Começa com Guadalupe. Próximos: os santos e as festas de dezembro e janeiro, depois o resto do ano, mês a mês.
3. **Missário:** a liturgia do dia (tempo, cor, celebração, ciclo A/B/C dos domingos e ano par ou ímpar dos dias de semana, referências das leituras); "preparar-se" (jejum eucarístico, confissão, chegar antes); e um caderno com anotações de antes, durante e depois de cada Missa, salvas só no aparelho.
4. **Aprender:** a catequese do zero. A Missa parte por parte, com postura e resposta de cada momento; o ano litúrgico; terço e rosário; novena; sacramentos; gestos.
5. **Orações:** as orações tradicionais com texto e explicação, em português e em latim; novenas; salmos.

## Leituras da Missa e salmos

O texto das leituras e dos salmos na tradução da CNBB depende de autorização. Até ela chegar:

- o Missário mostra as **referências** das leituras (por exemplo, Is 61,1-2a.10-11), calculadas pelo ciclo, sem o texto;
- os salmos da seção de orações usam a tradução do Padre Antônio Pereira de Figueiredo (domínio público), conferida numa edição digitalizada, ou o latim da Vulgata.

A tabela completa do Lecionário (que leitura cai em cada dia) é um conjunto de dados grande e precisa vir de uma fonte conferível, não de memória.

## Imagens dos cartões e dos santos

Não é possível gerar pinturas aqui. Três caminhos:

1. **Pinturas antigas em domínio público** (recomendado). É o que o cartão de exemplo usa: óleos de mestres antigos dentro do medalhão. O Wikimedia Commons tem milhares (Murillo, Zurbarán, Fra Angelico, Guido Reni), e a própria imagem de Guadalupe, de 1531, é de domínio público. Cada imagem entra com autor, data e origem registrados.
2. **Desenhos próprios em SVG**, como os de hoje: leves e coerentes, mas simples. Ficam como reserva para os dias sem pintura.
3. **Imagens geradas por IA**: dão resultado rápido, mas erram a iconografia (atributos dos santos, mãos, símbolos) e precisam de revisão uma por uma. Não recomendado para um app que ensina a tradição.

## Animações low poly: Three.js aguenta celular fraco?

Aguenta, com cuidado. O peso de uma cena low poly está menos nos polígonos (uma pessoa low poly tem de 1 a 3 mil triângulos, e qualquer celular com WebGL desenha isso a 60 quadros) e mais em quatro coisas:

- **Tamanho do código:** o Three.js tem cerca de 150 KB compactado. Ele só carrega quando a pessoa abre uma animação (import dinâmico), nunca na abertura do app.
- **Bateria e calor:** desenhar sem parar gasta. A cena desenha só enquanto anima, pausa fora da tela e para quando o app vai para o fundo.
- **Resolução:** limitar a densidade de pixels a 1,5, porque telas de densidade 3 triplicam o trabalho sem ganho visível em low poly.
- **Materiais:** cores chapadas (flat shading), sem sombras em tempo real, sem texturas, uma luz.

Com isso, um celular simples (por exemplo, um Galaxy da linha A de entrada) roda bem. Plano de reserva, se o teste num aparelho fraco decepcionar: modelar e animar no Blender, também em low poly, e exportar como **vídeo curto** (WebM) ou sequência de quadros. Fica com o mesmo visual e não gasta processamento nenhum, mas perde a interação (girar o terço na mão, por exemplo).

Recomendação: Three.js com as regras acima para as animações em que a interação ajuda (o terço, o sinal da cruz que a pessoa acompanha), vídeo para as que são só demonstração. Toda animação tem a versão parada, em imagens.

## Ordem de trabalho

1. Conferir Guadalupe com as fontes e completar as páginas de santos de dezembro e janeiro.
2. Orações básicas (português e latim) e o passo a passo do terço e do rosário.
3. A Missa parte por parte, com posturas.
4. Missário: liturgia do dia e caderno de anotações.
5. Imagens: escolher as pinturas de domínio público dos santos de dezembro e janeiro.
6. Protótipo de uma animação low poly (genuflexão), medida num celular fraco.
7. Textos do cartão do dia para todo o ano de 2027, mês a mês, conferidos com o Ordo e revisados.

## Terços e orações narrados

Pedido do autor em 12 de dezembro de 2026, para uma próxima etapa. As telas de oração e do terço já reservam um espaço discreto para o áudio.

- **Voz humana gravada** (recomendado): uma voz calma, com o terço completo, as orações principais em português e em latim, e um som ambiente opcional de igreja. É o que combina com a atmosfera do app. Arquivos em Opus ou AAC de baixa taxa ficam leves (um terço inteiro com cerca de 20 minutos ocupa de 5 a 8 MB) e funcionam sem internet.
- **Voz sintética**: as vozes neurais de hoje são boas, mas soam artificiais em oração longa e erram a pronúncia do latim. Serve como rascunho, não como versão final.
- **Leitura pelo próprio Android (TTS)**: é gratuita e não ocupa espaço, mas a qualidade varia de aparelho para aparelho. Fica como reserva de acessibilidade.
- Recursos: tocar com a tela apagada, avançar e voltar por mistério, acompanhar o texto destacado enquanto a voz reza.
