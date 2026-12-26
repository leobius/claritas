# Plano da Claritas

Atualizado em 25 de dezembro de 2026. Diz para que o app existe, o que já está de pé e o que vem depois. O detalhe de cada parte está no README.

## Para quem e para quê

Jovens de 13 a 25 anos que querem se converter ou voltar à fé católica. O app é gratuito e funciona inteiro sem internet e sem conta. Quem quiser pode criar uma, para levar o que guardou a outro celular e para usar o mural de orações; sem ela, nada sai do aparelho. Ele leva a pessoa à Igreja, à Missa e aos sacramentos, e não fica no lugar deles.

Quatro coisas andam juntas: a tradição que os avós viviam, a conversa com a vida de hoje, a fé rezada com outras pessoas e o hábito de rezar todo dia. Tudo dito com sutileza, sem explicar demais e sem tratar o jovem como criança.

## Princípio do conteúdo

O app existe para resgatar a tradição. Cada texto parte das fontes mais antigas e originais, e cada página de santo lista as suas fontes. Separar sempre três coisas: o que a Igreja ensina, o que a tradição conta e o que estudiosos afirmam. Nada de exagero nem de lenda apresentada como fato.

Fontes de referência, por assunto:

- **Vidas de santos:** Martirológio Romano; *Legenda Áurea* de Jacopo de Varazze (século XIII, para as tradições antigas, sempre indicando que é tradição); *Vidas dos Santos* de Alban Butler; as atas dos mártires; os escritos dos próprios santos; os documentos de canonização (vatican.va).
- **Aparições marianas:** os relatos originais (Guadalupe: *Nican Mopohua*; Lourdes: os depoimentos de Bernadette; Fátima: as *Memórias* da Irmã Lúcia; Aparecida: o relato do padre José Alves Vilela, de 1743, e o do padre João de Morais e Aguiar, de 1757).
- **Missa e catequese:** Catecismo Romano (de Trento), Catecismo da Igreja Católica, Instrução Geral do Missal Romano, *O Espírito da Liturgia* (Ratzinger), Dom Prosper Guéranger (*O Ano Litúrgico*).
- **Costumes do Brasil:** devoções populares registradas (festas juninas, Folia de Reis, Corpus Christi com tapetes, Semana Santa nas cidades históricas).
- **Calendário de referência:** o "Ordo Doméstica" enviado pelo autor serve para conferir santos e costumes de cada dia. Os textos e as imagens dele não são copiados (é produto licenciado para uso pessoal).

## Como o app se comporta

- Sem pontos, sequência de dias, medalha, ranking nem contagem de orações. Quem parou volta sem cobrança.
- Uma tela, uma ideia. Hoje mostra pouco, e o menu guarda o resto.
- Costumes e festas do povo entram com fonte, e o que é tradição é dito como tradição.
- Nenhuma tela simula sacramento nem guarda pecado.
- Dúvida de doutrina vai para um padre ou catequista antes de ir ao ar.

## O que já está de pé

- **Hoje, Calendário e Missário:** ano litúrgico com cores e celebrações, a liturgia do dia com o texto de todas as leituras e uma reflexão dos santos sobre o Evangelho, a Missa parte por parte em cenas, a Missa tridentina para acompanhar em latim e português e o caderno.
- **Santos:** 310 encontros, com história, provas e fontes.
- **História do santo em voz:** toca com a tela bloqueada. Nove gravadas, até 21 de janeiro.
- **Bíblia, Catecismo e Glossário:** a Bíblia inteira, com o que o Catecismo ensina ao citar cada versículo; o Catecismo por tema, ligado às perguntas em linguagem simples; e cem palavras da Igreja.
- **Orações:** orações em português e latim, guiadas e salmos. O **terço** e a **Via-Sacra** correm sozinhos, com pintura antiga, cordão e som de Igreja.
- **Novenas:** as mais rezadas no Brasil, cada uma com a sua história, as suas pinturas, um sinal que se abre a cada dia e a oração guiada.
- **Costumes e tradições:** quarenta e cinco costumes de casa e festas do povo, com pintura, fonte e a pergunta para quem viveu.
- **Comunidade sem servidor:** Rosário Vivo, terço na mesma hora, novena, pedido de oração e convite para a Missa, por link. Minha paróquia guarda horários, fotos e anotações.
- **Conta e mural de orações:** prontos no código e testados com um servidor de mentira. Faltam as contas do Firebase e da Cloudflare para ligar.
- **Hábito:** Meu dia com Deus, com lembretes na hora escolhida.
- **Depois do primeiro mês:** três caminhos curtos (o ritmo de quem ficou, achar um grupo, quando a vontade esfria). Entram em Hoje três semanas depois do último caminho lido.
- **Tela inicial do celular:** o santo, a pintura e a cor do dia num widget, que troca sozinho à meia-noite.
- **Buscar:** um campo só para tudo o que o app tem.

## O que vem depois

O lançamento ficou para 2027.

1. **Ligar a conta e o mural.** O passo a passo está em `servidor/LEIA-ME.md`. Junto com isso mudam as respostas da Play e a política de privacidade.
2. **Gravar as histórias dos outros santos.** São cerca de 300, uns 200 MB: não cabem no app, e por isso ele já sabe buscar as próximas na internet.
3. **Reflexões do resto do ano.** Há 48, de 26 de dezembro a 11 de fevereiro.
4. **Vozes.** São da ElevenLabs desde 24/12/2026, no terço, na Via-Sacra e nas orações, com o latim em duas vozes italianas (o terço inteiro também pode ser rezado em latim), e continuam com o aviso na tela. Se um dia aparecer uma pessoa de voz calma, com autorização assinada, são cerca de nove minutos de fala para o terço. A folha para ler, a autorização e o montador, que reconhece cada áudio sozinho, estão em `claritas-tools/voz/gravar`.
5. **Revisão de padre** dos textos novos: agradecimento do terço, Via-Sacra, costumes, os três caminhos de depois do primeiro mês, a página sobre escrúpulos, as reflexões e as frases do mural.
6. **Teste com cinco jovens** rezando o terço inteiro, em aparelho simples, com letra grande e com leitor de tela.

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
