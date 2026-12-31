# Claritas

App católico para quem está chegando: um misto de **guia para recém-convertidos** com **missal e calendário litúrgico de 2027**.

Este arquivo é o ponto de partida do projeto. Ele registra a ideia, o tom, o que já está decidido e o que ainda precisa ser decidido. A primeira parte implementada é o calendário com o cartão do dia (ver "Estado atual").

O projeto não tem fins lucrativos.

Falar sempre em português com o autor.

## Para quem é

Desde dezembro de 2026, o app quer alcançar sobretudo jovens de 13 a 25 anos, muitos deles longe da Igreja, e levá-los até ela.

Para o recém-convertido que quer viver a fé com seriedade e se sente perdido: não sabe quando ajoelhar, como rezar o terço, o que é o tempo litúrgico de hoje, onde tem missa perto. O autor do app é um recém-convertido e está fazendo o app que gostaria de ter tido.

O app ensina sem infantilizar e sem pressa. Quem abre deve sentir que entrou numa igreja vazia no fim da tarde.

## A regra central: reviver a tradição

Decidida pelo autor em 23 de dezembro de 2026. **Tudo na Claritas gira em torno da tradição.** O app existe para reviver a fé e a cultura católica do Brasil: o que os nossos avós faziam e muitos jovens nem sabem que existe, das devoções da Igreja às festas do povo (festa junina, folia de Reis, malhação do Judas, mês de Maria).

- **Nada de inventar moda.** Oração, devoção, costume e forma de rezar junto só entram se já existem na tradição, com a origem e a fonte. A interface pode ser nova; a prática, não.
- **Fontes confiáveis:** Santa Sé, CNBB, dioceses, Diretório sobre a Piedade Popular, Ritual Romano, Guéranger, Câmara Cascudo, IPHAN e o Centro Nacional de Folclore e Cultura Popular.
- **Três coisas sempre separadas:** o que é da Igreja, o que é costume do povo e o que é lenda ou crendice.
- **A tradição precisa estar à vista.** Um costume que só aparece no cartão do seu dia ninguém descobre. Ele também tem lugar próprio, com o "como fazer".

## O objetivo: conquistar o coração do jovem

A tradição é a raiz, não um museu. O autor pediu cinco coisas que valem juntas:

1. **Conversar com a modernidade:** a forma, a linguagem e o ritmo são de hoje. A prática é a de sempre.
2. **Senso de comunidade:** ninguém vive a fé sozinho. O app aproxima de gente de verdade, da família e da paróquia.
3. **Reviver as tradições**, com origem e fonte.
4. **Ajudar a criar hábito**, sem pontos, sequência nem culpa: um gesto pequeno, ligado a algo que a pessoa já faz.
5. **Principalmente, ajudar a enxergar a fé no cotidiano:** a escola, a casa, o trabalho, o caminho, e um gesto possível hoje.

**Com sutileza.** O jovem é inteligente e percebe quando falam de cima. A ligação com o dia a dia aparece num detalhe verdadeiro, e ele conclui sozinho. O texto não supõe defeito nem hábito de quem lê ("você vive no celular"), não explica a moral, não usa gíria, pergunta retórica nem "que tal". Se a ligação não vier natural, fica de fora.

## Tom e atmosfera

- **Tradicional, etéreo e sério, e ao mesmo tempo aconchegante.**
- Sensação de sacralidade: luzes baixas, penumbra, brilho de vela.
- Som ambiente discreto e sacro, que não atrapalhe a leitura.
- Nada de mascote, gamificação, pontos, sequência de dias ou notificação insistente.
- Texto sóbrio e acolhedor. O app explica, não cobra.

## O que o app faz

1. **Calendário litúrgico de 2027.** Cada dia tem um cartão que abre como um popup e conta um pouco da tradição daquele dia: santo, festa, tempo litúrgico, cor, costumes. Os exemplos de cartão que o autor enviar ficam em `exemplos/`.
2. **Missal.** Acompanhar a Missa: as partes, as respostas, as leituras do dia.
3. **Orações.** Ensinar as orações, do sinal da cruz ao rosário, com o texto e a explicação de cada uma.
4. **Liturgia explicada.** O que acontece em cada parte da Missa e por quê; os gestos e as posturas.
5. **Animações em Three.js, leves e simples,** para ensinar o que se aprende vendo: quando e como fazer a genuflexão, como rezar o terço e o rosário, o sinal da cruz, as posturas na Missa.
6. **Biblioteca católica.** Bíblia, escritos de santos e clássicos de espiritualidade.

Fora da primeira versão: os horários de Missa de cada paróquia (ver "Adiado").

## Decisões tomadas

Decididas pelo autor em 12 de dezembro de 2026.

### Rito

- **O app acompanha a Missa atual (forma ordinária), celebrada com reverência**, o mais próxima possível da tradição: é a que o novato encontra na paróquia, e só a Missa tridentina seria de acesso difícil para quem está chegando.
- **Há uma seção dedicada à Missa tridentina** (Missal de 1962), para quem quer conhecer ou já frequenta.
- O que se ensina na parte principal privilegia o sacro: genuflexão, silêncio, comunhão com reverência, latim nas orações que a Igreja conserva em latim, canto gregoriano como referência.
- O app ensina e mostra a beleza da tradição sem atacar ninguém. Os textos não entram em polêmica sobre ritos nem falam mal de outras formas de celebrar.

Consequências práticas:

- O calendário principal é o atual. A seção tridentina tem o calendário de 1962, que é diferente (outras datas de santos, tempos como a Septuagésima). O cartão do dia pode mostrar os dois.
- As posturas e as respostas mudam de um rito para o outro; as animações precisam dizer a qual rito se referem.

### Textos e traduções

- **O autor decidiu usar as traduções modernas:** para a Bíblia, a Ave Maria ou a da CNBB, a que estiver disponível; para a Missa, a tradução oficial da CNBB. O app é desenvolvido com esses textos enquanto o autor pede a autorização em paralelo.
- Não existe API paga que resolva os direitos: quem autoriza são as editoras e a CNBB. Pagar por um serviço de dados não dá licença para reproduzir o texto no app.
- Recomendação registrada: **pedir a autorização antes de publicar na loja**, não depois. Desenvolver com os textos é uma coisa; distribuir sem licença é o que gera o problema. O risco concreto é a editora pedir a retirada do app na Play, e isso conta contra a conta de desenvolvedor da Leobius, que é a mesma do Clarice e do EnQ.
- O fato de o projeto não ter fins lucrativos ajuda no pedido de autorização, mas não dispensa a autorização.

### Visual

- **Cara jovem, clara e leve, sem gamificar.** O app quer atrair jovens: menos moldura e pergaminho, mais luz, cor e coisas que se tocam. O pergaminho fica só no cartão do dia, que é a imagem compartilhada.
- **A cor tem sentido.** `data-cor` no `<html>` recebe a cor litúrgica de hoje e define `--season`, `--season-ink`, `--season-pale` e `--season-aura` em `tokens.css`. Texto usa sempre `--season-ink`, que tem contraste para letra pequena.
- **Uma tela, uma ideia.** O Hoje mostra só o dia: uma pintura grande, o nome do que se celebra, a semana, o Evangelho e uma oração para agora. O resto mora no menu lateral (`src/components/menu/SideMenu.tsx`) ou nas abas. A próxima festa aparece sozinha, com os dias que faltam. Antes de pôr algo novo no Hoje, veja se o lugar dele não é o menu.
- **O Missário prepara a Missa.** "O dia" traz as leituras na ordem em que são ouvidas, com o Evangelho na primeira tela, e duas linhas do sentido da semana. Costumes, algo para viver e orações ficam na "Mensagem do dia" (`DayLinks`), sem repetir aqui. Explicação e fonte vão recolhidas (`FoldItem`), em lista simples e sem caixa dentro de caixa.
- **Navegação.** A barra de baixo tem os cinco lugares principais; o menu lateral tem o que é da pessoa (novenas, caderno, salvos) e o que é para descobrir.
- **A semana escolhe o dia.** A mesma faixa (`WeekStrip`) serve no Hoje e no Missário: o dia escolhido fica pintado com a cor litúrgica dele, e o ponto dourado marca festa.
- **A pintura do dia.** Santo ou festa usa a pintura própria. Nos outros dias, `src/content/gospelArt.ts` liga o tema do Evangelho a uma pintura da mesma cena (a tempestade acalmada, o filho pródigo). Muitas são da vida de Cristo de James Tissot (`src/content/art/evangelhosTissot.ts`). Sem par exato, usa uma do tempo litúrgico que não conte a cena de outro Evangelho.
- **As animações vestem a cor do dia.** A casula e o pano do altar seguem o calendário litúrgico em todas as cenas (`vestmentOn` em `src/animations/vestments.ts`): roxo no Advento, branco no Natal, verde no Tempo Comum, vermelho nos mártires. A estola da confissão é sempre roxa.
- **Rosácea do dia.** Quando a celebração não tem pintura, `src/design/roseWindow.ts` desenha um vitral a partir da data e da cor: o mesmo dia dá sempre o mesmo desenho.
- **Letras.** Fraunces nos títulos, Newsreader na leitura, Inter na interface. Cormorant e Cinzel ficam só no cartão do dia.
- **Oração do momento.** `src/prayers/moment.ts` escolhe a oração pela hora e pelo tempo litúrgico (manhã, Angelus ou Regina Caeli, noite).

### Atrair sem apelar

Decidido em dezembro de 2026, depois de pesquisa sobre curiosidade, motivação, hábito e identidade de jovens. A ideia que une tudo: **por fora, um nome; por dentro, uma vida.**

- **A curiosidade vem da pessoa, não do aplicativo.** Cada santo tem um gancho (uma frase honesta que abre uma pergunta), a virada (a resposta, logo em seguida), três marcas e uma história de três ou quatro telas. O gancho nunca exagera: tudo o que ele diz está escrito na vida do santo.
- **O vitral.** O santo escolhido do dia aparece como um vitral que se acende com o toque. Só uma vez por santo, e só ali e na entrada do app. Nada se ganha, nada se coleciona.
- **"Alguém como você".** Portas pelo que a pessoa vive ("Perdi alguém que eu amava") e pelo jeito dela. Nas portas de dor vêm primeiro os telefones de ajuda.
- **Todo caminho termina fora da tela:** ir à Missa, rezar, dormir, chamar alguém. Nada de rolagem sem fim, contagem, prêmio, raridade, culpa ou pressa.
- **Som só quando a pessoa toca.** Sem som ao abrir e sem som de teclas: muita gente abre o app em silêncio, dentro da Igreja. O toque do vitral e das contas do terço é uma vibração leve, e pode ser desligado no celular.
- **Som ao fundo, desligado por padrão.** As animações, o terço e as orações guiadas têm um botão que liga e desliga um órgão suave (`src/ambience`), baixo e sem palavras, para não atrapalhar a leitura. Com a voz ligada ele abaixa, e na Oração Eucarística se cala por inteiro. Passar de uma tela a outra não recomeça a música. A escolha vale enquanto o app estiver aberto: abrir de novo é sempre em silêncio. O canto gregoriano fica na página dele, para ser ouvido por si.
- **O órgão de fundo** (`public/sons/fundo.ogg`) foi gerado no ElevenLabs: entradas de órgão sobre um coro distante de boca fechada, tudo no mesmo tom. É um círculo de 4 min 48 s sem começo nem fim. O arquivo guarda um segundo a mais de cada lado, e o app repete só o miolo (`BACKGROUND`), por isso a emenda não aparece.
- **O player do canto se recolhe** numa bolinha no canto da tela, e o canto continua, também com a tela apagada.
- **Minha paróquia** (`src/parish`, `src/components/parish`): a pessoa procura pelo nome ou pela cidade, ou toca em "Igrejas perto de mim", e a escolhida já vem com nome, endereço, telefone e caminho no mapa. Depois ela junta a Missa em que vai (com lembrete), fotos e anotações. Tudo fica no aparelho; a localização é aproximada, usada só no toque, e não é guardada.
- **Meu dia com Deus** (`src/routine`, `src/components/routine`, `src/notifications`): lembretes para rezar ao acordar, no Angelus, no terço (de manhã ou antes de dormir) e à noite, e o da Missa. Tudo começa desligado, com hora e dias à escolha. Um aviso por momento, sem repetir, sem cobrar e sem contar dias. O texto segue o tempo litúrgico, e há uma opção discreta que não fala de oração. São marcados no próprio aparelho, 30 dias à frente, e renovados quando o app abre: quem passa um mês sem abrir deixa de ser avisado. O convite para ligar aparece uma única vez, depois de uma oração guiada. No plugin, o mês de `schedule.on` conta do zero no Android (`androidMonth`): conferir ao atualizar a versão. O Android pode atrasar um aviso em até uma hora; `scripts/corrigir-plugins.mjs` roda a cada `npm install` e corrige o plugin para pedir no máximo dez minutos, sem permissão extra.
- **Por onde seguir** (`src/storage/journey.ts`, `src/paths/nextStep.ts`): a abertura pergunta "O que trouxe você aqui?" e leva direto ao caminho certo. Em Hoje, uma linha só: "Você parou aqui", se há um caminho pela metade, ou "Quando quiser", com o próximo caminho. Aparece o nome do caminho, nunca o passo, que pode ser íntimo. Sem porcentagem, sem contar dias; sai sozinha em 30 dias ou no toque. Os caminhos de quem já vai (`um-mes-depois`, `meu-lugar`) só são sugeridos três semanas depois do último caminho lido.
- **Tela inicial do celular** (`src/widget`, `DayWidget.java`): um widget nativo com a pintura, o nome e a cor do dia. O Android não roda o código do app fora dele, então `npm run dias` escreve em `public/dados/dias` o que Hoje mostraria em cada dia de 2026 a 2032; um teste avisa se ficou velho. Troca à meia-noite sem acordar o celular. Não mostra nada que a pessoa escreveu.
- **Costumes e tradições** (`src/customs`, `src/components/customs`): para voltar a ser vivido o que nossos avós faziam: quarenta e cinco costumes de casa e festas do povo, do pedir a bênção à malhação do Judas. Cada um diz o que é, como fazer e de onde vem, separa o que é da Igreja, do povo e o que é lenda, e traz as fontes ligadas. Os da época aparecem primeiro, pelo calendário (`season.ts`). A pessoa pode mandar a pergunta a quem viveu aquilo e guardar o que contaram (`src/storage/memories.ts`), só no aparelho. Os trechos que provam cada afirmação ficam fora do repositório, em `claritas-tools/costumes`.
- **Liturgia do dia** (`src/missal/readings`, `src/components/missal/LiturgyScreen.tsx`): as leituras, o salmo e o Evangelho da Missa, com o texto inteiro na tradução Ave-Maria, um de cada vez, na ordem em que se ouvem. Abre pelo cartão de Hoje ou pelo Missário, com a capitular na cor litúrgica e a resposta do povo no fim. `passage.ts` entende as citações do lecionário (pulos, dois capítulos, forma breve). Um teste confere todos os dias de 2026 a 2053. Na Missa se lê outra tradução, e a tela diz isso.
- **Reflexão do dia** (`src/missal/reflections`): depois do Evangelho, um trecho curto de um santo ou Doutor da Igreja sobre aquela página (Agostinho, Crisóstomo, Beda, Teresinha), traduzido do latim, do francês ou de uma tradução em domínio público. Não se chama homilia, porque homilia é a do padre na Missa. A reflexão é ligada ao Evangelho, não à data: volta sozinha quando ele se lê de novo, e sem ela a tela só não mostra nada. As de 26 de dezembro a 11 de fevereiro estão prontas. O original, o endereço, os cortes e as dúvidas para o padre ficam em `claritas-tools/reflexoes`, com `para_app.py`, que gera o arquivo do app.
- **Bíblia** (`src/bible`, `src/components/bible`): os 73 livros na tradução Ave-Maria, por testamento, grupo, livro e capítulo, pela tela Hoje, pelo menu ou pela busca. Cada livro é um arquivo em `src/bible/text`, lido só quando abre; os Evangelhos vêm de `src/missal/gospel`, para o texto ser um só. Cada versículo tem um rótulo ("12", ou "22-32" quando a edição junta vários). Tocar num versículo, ou em vários, permite salvar, enviar e ver **o que o Catecismo ensina ao citar aquela passagem**: é o comentário oficial, e o número sublinhado avisa onde ele existe. Os Salmos têm o número da Vulgata, e a tela diz o outro número. A busca entende "jo 3,16" e procura palavras no texto inteiro. O app guarda o versículo em que a pessoa parou (`src/storage/bibleStop.ts`). Quem gera os textos, com as correções e as dúvidas, é `claritas-tools/biblia`.
- **Catecismo** (`src/catechism`, `src/components/catechism`): o Catecismo da Igreja Católica inteiro, por tema, com busca e ida direta a um número. As notas abrem com um toque, e cada parágrafo pode ser salvo ou enviado. No fim da parte, **Em palavras simples** leva às perguntas, às palavras e aos costumes do app que explicam os mesmos parágrafos (`plainWords.ts`, pelas fontes de cada texto). `citations.json` liga cada versículo aos parágrafos que o citam. Quem gera os textos é `claritas-tools/catecismo`.
- **Leitura** (`src/components/reading`): a barra que fica no alto quando o título sai da tela, a barra do trecho escolhido e a folha do Catecismo são as mesmas na Bíblia, no Catecismo e na Liturgia do dia.
- **Glossário** (`src/glossary`, `src/components/glossary`): cem palavras da Igreja, do turíbulo ao INRI: o que é, como aparece na prática, com o que se confunde e de onde vem, com fonte. Acha também pelo nome do povo ("chapeuzinho do papa") e pelo nome escrito errado (`outrosNomes`, que só serve à busca). Quando a palavra se vive, leva à oração ou ao costume (`links.ts`). As provas ficam em `claritas-tools/glossario`. Abre por assunto ou de A a Z. O que se vê tem foto ou pintura de licença livre (`images.ts`), com autor, licença e origem logo abaixo; as abstratas ficam só no texto. No guia da Missa, a palavra que o glossário explica aparece sublinhada e abre uma folha ali mesmo (`inText.ts`, `ExplainedText.tsx`); as que todo mundo conhece ficam de fora.
- **História do santo em voz** (`src/saints/storyAudio.ts`, `public/historias`): a vida do santo do dia, lida em voz alta, em Hoje e na página dele. Toca pelo mesmo tocador dos cantos (`src/chants/player.tsx`), por isso continua com a tela bloqueada e em outro aplicativo. O teste compara a história da tela com a que foi gravada (`recordedStories.json`) e falha se o texto mudar. Nove histórias vão dentro do app. As próximas podem ficar na internet: com `VITE_AUDIO_URL` (só https) no `.env`, e a duração em `STORIES.naInternet`, o app busca `<endereço>/historias/<id>.ogg`.
- **Rezar o terço** (`src/rosary`, `src/components/rosary`): a leitura corre sozinha, frase por frase, com a pintura do mistério em cima e as contas passando num cordão, como nos dedos. `script.ts` transforma as orações em linhas que cabem num fôlego e diz quem puxa e quem responde; `reader.ts` é o andamento, pelo ritmo ou pela voz. O desenho segue a Rosarium Virginis Mariae: olhar a cena (29), um silêncio depois do mistério, que não encurta com o ritmo (31), peso no nome de Jesus (33) e o Glória em destaque (34). O terço inteiro e um mistério só têm a mesma dignidade. Se o Android fechar o app, continua de onde parou por seis horas. Sem contagem de terços e sem meta de tempo.
- **Voz** (`public/voz`, `src/rosary/voiceClips.ts`, `src/voice`): duas vozes em português, um homem e uma mulher, no terço, na Via-Sacra, nas páginas de oração e na oração da manhã e da noite; e duas vozes italianas nas orações que têm o texto em latim. No terço e na Via-Sacra ele puxa e ela responde; nos salmos alternam os versos, como num coro. Vem desligada, e a tela diz que as vozes são sintéticas, para ninguém pensar que é uma pessoa rezando. Foram geradas com a ElevenLabs (modelo `eleven_v4`, plano pago, que dá a licença de uso) e vão prontas dentro do app: o celular não fala com serviço nenhum. O que cada trecho diz sai do texto da tela, em `src/voice/everyClip.ts`. Para refazer:
  1. ponha `ELEVENLABS_API_KEY` no `.env`, que fica fora do repositório, e rode `npm run voz -- <pasta> <voz dele> <voz dela> <voz do latim> <voz que responde em latim> [trechos]`. Trecho já gravado com a mesma voz e as mesmas palavras não é pago de novo;
  2. rode `node scripts/preparar-voz.mjs <pasta> <pasta pronta>`, que apara o silêncio, iguala o volume e guarda o tempo de cada frase;
  3. ouça ou confira se toda palavra foi dita certa;
  4. rode `node scripts/instalar-voz.mjs <pasta pronta>`.

  O teste compara o texto da tela com o que foi gravado (`src/voice/recordedTexts.json`) e falha se uma palavra mudar: regrave o trecho e só então rode `npx vitest run src/voice -u`.
- **Latim em voz alta** (`src/prayers/spokenLatin.ts`, `src/voice/latinSound.ts`): com a oração em latim, "Ouvir" a lê com a pronúncia da Igreja, à romana. Um puxa e o outro responde; os salmos, o Te Deum e o Veni Creator vão em dois coros. O gerador não fala latim, então `latinSound.ts` escreve cada palavra como um italiano a leria certo ("gratia" vira "gràzia", "mihi" vira "michi"), só para a gravação: na tela fica o texto litúrgico. A sílaba forte vem de `latinStress.ts`, tirada do Breviário e do Missal do [Divinum Officium](https://github.com/DivinumOfficium/divinum-officium), que imprimem os acentos. O teste não deixa passar palavra comprida sem acento marcado.
- **Terço em latim** (`src/rosary/latin.ts`, `latinWords.ts`): escolhe-se antes de começar ou no alto da tela, no meio da oração, sem perder a conta. Cada frase latina leva embaixo o seu sentido, que é a oração em português inteira, na ordem. O mistério é anunciado em latim e meditado em português, com a gravação que já existia. Os nomes dos mistérios são os do apêndice do [Compêndio do Catecismo](https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_po.html), corrigidos três erros de digitação da página ("Tempio", "coniúcta" e "in Hortu", que na Vulgata é "in horto", Jo 18,26). "Infinitas graças vos damos" é costume da nossa língua, não tem latim e fica em português.
- **Passeio de primeiro acesso** (`src/home/tours.ts`, `src/components/ui/Tour.tsx`): balões curtos que mostram onde fica cada coisa, uma vez em cada aba e no menu, na primeira visita. Dá para pular e para rever nos Ajustes. Quando o passeio mudar de verdade, aumente `EDITION`, e quem já usa o app o vê uma vez.
- **Via-Sacra** (`src/viaSacra`, `src/components/viaSacra`): a mesma leitura que corre sozinha, com as catorze telas de Giandomenico Tiepolo e uma cruz por estação no cordão. O texto é de Santo Afonso na tradução de D. Joaquim Silvério de Sousa; entre as estações vai a estrofe "Santa Mãe, isto vos peço". A forma breve deixa Pai-Nosso, Ave-Maria e Glória para o fim. Aparece em Hoje só nas sextas-feiras da Quaresma. O app não fala de indulgência. A pesquisa, com o texto fiel e as trocas, fica em `claritas-tools/via-sacra`.
- **Página de oração** (`src/prayers/pages.ts`, `src/components/prayers/PrayerDetail.tsx`): a pintura, o nome, uma frase, e logo a oração, em português ou em latim com o sentido embaixo. Quando rezar, como e de onde vem ficam depois do texto; fontes e pintura, recolhidas. A capa, os quadros e os passos com pintura (`src/components/painted`, `src/styles/painted.css`) são os mesmos das novenas, da oração da manhã e da noite, da Via-Sacra e do terço. As pinturas, os créditos (`src/prayers/art.ts`) e as luzes saem de `claritas-tools/oracoes/gerar.py`: para trocar uma, mude a tabela de lá e rode de novo.
- **Novenas** (`src/novenas`, `src/components/novenas`): um arquivo por novena em `data/`, com a história em até cinco marcos, o sinal, as três pinturas, a ordem da oração e as fontes. A oração guiada usa a mesma leitura do terço, e um símbolo próprio (a rosa, o lírio, o manto) se abre a cada dia. `santos` liga a novena às páginas dos santos, nos dois sentidos. As pinturas passam por `scripts/rostos/colecao.py`, que comprime, acha o foco e tira as cores de fundo; o foco que sai errado se corrige em `focos-novenas.json`. Os testes conferem textos, licenças, datas e se toda oração citada existe.
- **Missa tridentina** (`src/tridentine`, `src/components/tridentine`): acompanhar a Missa parte por parte, em tela cheia, com o latim e o português das respostas, e assuntos curtos em página própria. O calendário de 1962 fica no último assunto.
- **Buscar** (`src/search`, `src/components/search`): um campo só, no menu, para orações, santos, costumes, palavras do glossário, livros da Bíblia, perguntas, cantos e caminhos. Ignora acento, plural e palavras de ligação, e dá mais peso ao título. Quem escreve palavras de socorro vê primeiro **Preciso de ajuda**. A busca acontece no aparelho e não fica guardada.
- **Conta, só para quem quer** (`src/account`, `src/cloud`, `src/components/account`): entrar com o Google ou com e-mail e senha leva para outro celular o que a pessoa guardou (salvos, caderno, novenas, preferências). O app abre e funciona inteiro sem conta. A conta e o mural só aparecem quando existem `VITE_API_URL` e os quatro `VITE_FIREBASE_*`; sem eles, nada muda. `contract.ts` é o combinado entre o app e o servidor. `npx vite --mode simulada` abre o app com conta e mural de mentira, para desenhar e testar (`e2e/nuvem`). No iPhone ainda não há conta, porque a loja exige também o "Entrar com a Apple".
- **Mural de orações** (`src/wall`, `src/components/wall`): quem tem conta pede oração, com ou sem o nome, e os outros rezam. Coração e "Rezei por você" (mãos juntas), que mostra uma oração curta da tradição. Só quem pediu vê os números, para o mural não virar disputa. Nos três pontos: comentar, denunciar, bloquear e apagar. Link, telefone e e-mail são recusados; o que parece pedido de socorro mostra antes os telefones de ajuda. Cada pedido some em 30 dias. Quem modera decide dentro do app.
- **Servidor** (`servidor/`): Cloudflare Workers e D1, com a entrada pelo Firebase, tudo nos planos gratuitos. Guarda a cópia da pessoa e o mural, apaga o que venceu e tem a página para apagar a conta, que a Play exige. O passo a passo para pôr no ar está em `servidor/LEIA-ME.md`. Tem os próprios testes: `cd servidor && npm ci && npm run check && npm test`.
- **Rezar junto, sem servidor** (`src/together`, `src/livingRosary`, `src/components/together`): o convite sai do celular direto para a conversa. A mensagem se explica sozinha, e o link leva os dados só depois do `#`, parte do endereço que o navegador nunca envia a servidor nenhum. O link é tratado como entrada de fora: `gatheringFrom` confere cada campo. Cinco formas, todas já praticadas na Igreja: Rosário Vivo, terço na mesma hora, novena, pedido de oração e ir à Missa com alguém. Ninguém vê quem rezou.
- **Rosário Vivo:** Beata Paulina Jaricot, Lyon, 1826; aprovado por Gregório XVI em 1832. Segue o roteiro de 2026 das Pontifícias Obras Missionárias do Brasil: vinte pessoas, um mistério por dia cada uma, com um continente por mistério, e o próprio roteiro aceita grupos por WhatsApp e aplicativos. O app só guarda se a dezena de hoje foi rezada, sem contar dias.
- **O endereço do convite** é `https://leobius.com.br/claritas/junto`. Para abrir direto no app, o site precisa da página e do arquivo `/.well-known/assetlinks.json` com a impressão digital da chave da Play. Sem isso, a pessoa cola a mensagem em "Recebi um convite".
- **Só Igrejas católicas romanas na lista.** `public/dados/igrejas.json` sai do Overture Maps (licença aberta) por `scripts/paroquias/baixar.py` e `limpar.py`, que tiram as de outras confissões pelo nome, pelo site e pelas redes, e na dúvida deixam de fora. O Google Maps só é aberto por link: os termos dele não deixam guardar nome, endereço nem foto.
- **O app não simula sacramento,** não responde como se fosse padre e não guarda pecado.

### Adiado

- **Horários de Missa das paróquias.** Voltam quando houver uma fonte confiável, que deve ser a própria paróquia (ver "Comunidade"). Enquanto isso, a pessoa anota os da Missa em que vai.

### Planos para o futuro

- **Ligar a conta e o mural.** O código está pronto desde 25 de dezembro de 2026. Antes de ligar: criar o projeto no Firebase e a conta na Cloudflare (`servidor/LEIA-ME.md`), refazer as respostas em "Segurança dos dados" e no questionário de conteúdo da Play, atualizar a política de privacidade e confirmar a idade mínima (hoje 16 anos, em `MIN_AGE`). Prática religiosa é dado sensível na LGPD.
- **Comunidade viva e local: o objetivo final.** Procurar a paróquia de qualquer cidade, mesmo pequena, e achar tudo sobre ela: horários de Missa e confissão, avisos, grupos (de jovens, de crisma, de terço), eventos e pessoas que respondem dúvidas. O foco é levar ao encontro de verdade, na Igreja da própria cidade, e não juntar seguidores: comunidade parada é pior do que nenhuma, então cada paróquia só abre a sua quando tiver alguém cuidando dela.
  1. Hoje: escolher a paróquia, com fotos e anotações só no aparelho.
  2. Página de cada paróquia, mantida por ela, com horários e avisos. Os códigos de `igrejas.json` já servem de base.
  3. Galeria compartilhada da paróquia, com moderação e autorização de quem aparece, sobretudo menores.
  4. Pessoas para tirar dúvidas e grupos. Pede antes: o login, verificação de quem fala em nome da paróquia, denúncia, e proteção para menores (sem mensagem privada entre adulto e adolescente).

## Decisões em aberto

- **Qual calendário atual?** O romano geral ou o próprio do Brasil (CNBB), que tem santos e solenidades do país. Sugestão: o do Brasil.
- **De onde vêm os textos da Ave Maria e da CNBB?** Achar uma fonte digital confiável e conferir contra a edição impressa.
- **Latim lado a lado?** Mostrar as orações também em latim, junto do português.
- **Plataformas.** Só Android, como o Clarice, ou também iOS e web.
- **Respostas da Missa.** A Santa Missa parte por parte, no Aprender, ensina as respostas usadas no Brasil ("Ele está no meio de nós", "O amor de Cristo nos uniu"), com o latim ao lado. Conferidas em folhetos das dioceses de São José dos Campos (2023) e Santo André (2026).
- **Leituras da Missa.** `src/missal/lectionary` traz só as referências, nunca o texto bíblico: a tradução litúrgica tem direitos reservados. `readingsFor(day)` devolve as leituras e `citation.ts` troca a sigla pelo nome do livro. Festas de padroeiro local não entram.
- **Nome.** O app se chama Claritas (latim: claridade; na Vulgata, a glória de Deus, Lc 2,9). "Missário" continua como o nome da aba de preparação para a Missa. Identificador Android: `com.leobius.claritas`. Na loja, usar nome composto, por exemplo "Claritas: Iniciação Católica": já existe um app "Claritas" na App Store brasileira e há marcas com o nome na classe 41 do INPI. Consultar um agente de propriedade industrial antes de registrar a marca.
- **Revisão do conteúdo.** Quem confere a doutrina e a liturgia antes de publicar. Um padre ou alguém com formação revisando evita erro num assunto em que erro pesa.
- **Publicação.** Sai pela Leobius, na mesma conta da Play. Pacote sugerido: `com.leobius.missario`. Definir se terá alguma monetização ou se será gratuito como o Clarice.

## Direitos autorais do conteúdo

É o maior risco do projeto. A obra original ser antiga não libera a tradução: cada tradução para o português tem dono até 70 anos depois da morte do tradutor. A decisão do autor sobre isso está em "Textos e traduções"; esta seção fica como mapa do que depende de autorização.

Fontes a avaliar (de memória, conferir antes de usar): a biblioteca aberta `romcal` gera o calendário litúrgico atual, inclusive o do Brasil; o projeto aberto Divinum Officium reúne os textos do Missal e do Ofício de 1962; a API.Bible oferece versões da Bíblia com licença por versão. Nenhuma delas substitui a autorização para os textos da CNBB.

Protegidos, e portanto só com autorização:

- as traduções modernas da Bíblia (Ave Maria, Jerusalém, CNBB, Pastoral);
- os textos litúrgicos em português do Missal Romano e do Lecionário (CNBB);
- o Catecismo da Igreja Católica e os documentos dos papas (Libreria Editrice Vaticana);
- a maioria das vidas de santos e dos missais de fiéis em edição recente.

Provavelmente livres, a confirmar um por um (tradutor, data da morte e fonte do texto):

- a Bíblia na tradução do Padre António Pereira de Figueiredo (século XVIII, feita da Vulgata);
- a Vulgata e os textos latinos do Missal de 1962;
- os Sermões do Padre Antônio Vieira e as obras do Padre Manuel Bernardes;
- traduções antigas da Imitação de Cristo;
- as orações tradicionais (Pai-Nosso, Ave-Maria, Credo, Salve-Rainha, mistérios do rosário), que são de uso comum.

Caminhos possíveis: usar só o que é livre, pedir autorização às editoras e à CNBB, ou escrever texto próprio de explicação e apontar para as fontes oficiais onde o texto não puder ser reproduzido. Os textos explicativos do app (o que é cada parte da Missa, a tradição de cada dia) podem ser escritos para o projeto, desde que revisados.

## Como o projeto deve ser construído

A decidir quando o trabalho começar. Pontos de partida, vindos do que já funcionou no Clarice:

- **Mesma base técnica do Clarice** (React, TypeScript, Vite e Capacitor para Android) é o caminho mais curto: o autor já tem o ambiente, a assinatura, o pipeline de release e a conta da Play prontos, e o Three.js roda bem nessa base.
- **Tudo funciona sem internet.** Calendário, orações, missal e biblioteca ficam no aparelho.
- **Sem anúncios e sem rastreadores.** O app inteiro funciona sem conta, com os dados só no aparelho. A conta, quando for ligada, é opcional: guarda uma cópia para trocar de celular e abre o mural.
- **Calendário gerado por regra, não digitado à mão.** As datas móveis (Páscoa, Cinzas, Pentecostes, Advento) saem de cálculo, com testes para 2027 e para os anos seguintes.
- **Animações leves.** Os corpos são desenhados por fórmulas (campos de distância) em `src/animations/figures/forge` e gravados prontos em `corpos.bin`: depois de mudar uma fórmula, rode `npm run corpos`. Cada animação precisa de uma versão parada, em imagens, para quem desliga movimento ou tem aparelho fraco.
- **A Igreja das cenas** é modelada e iluminada no Blender pelos scripts de `scripts/igreja`, e a luz vai pronta em imagens para `src/animations/church/assets`, para o celular não ter que calcular nada. As imagens paradas dos caminhos (`public/imagens/cenas`) saem dessas mesmas cenas, uma para cada cor litúrgica onde a cor aparece (`src/paths/sceneFile.ts`): refaça-as quando a Igreja ou o padre mudarem. Depois de mudar o modelo, rode `BLENDER=/caminho/do/blender npm run igreja` (uns 20 minutos; `npm run igreja 8` faz um rascunho rápido). O Blender só é preciso para isso, não para compilar o app. As 30 partes da Missa, com planos de câmera, gestos e legendas, ficam em `src/animations/mass`.
- **Som opcional e desligado por padrão em lugares públicos:** a pessoa pode abrir o app dentro da igreja.
- **Acessibilidade desde o início:** letra ajustável, contraste suficiente mesmo com as luzes baixas, leitor de tela.

## Preferências do autor já conhecidas

Valem no Clarice e devem valer aqui, até o autor dizer o contrário:

- Conversar em português.
- Não escrever comentários no código. As decisões que não se adivinham lendo o código ficam em `docs/PORQUES.md`.
- Ações secundárias são botões de verdade, nunca texto sublinhado com cara de link.
- Testar antes de cada commit; commit e push depois de cada entrega.
- **Percursos no navegador** (`npm run percursos`, em `e2e/`): abrem o app de verdade e conferem o que os testes de unidade não veem, como o caderno que não pode perder texto, o foco ao abrir uma página e o terço do começo ao fim. Rodam também no CI.
- **Política de conteúdo.** O build põe no `index.html` uma regra (`content-policy` em `vite.config.ts`) que só deixa o app carregar o que veio com ele. Se algo novo precisar de um endereço de fora, ele falha calado no app e aparece no percurso "nada do app esbarra na política de conteúdo".
- **A imagem da mensagem do dia** (`src/share/cardImage.ts`) tem sempre 1200 por 1600. O WhatsApp encolhe o que passa de 1600 no lado maior, e a tira comprida de antes chegava pela metade, com a letra desfeita. Quando o texto não cabe, `cardPages.ts` reparte em mais imagens e nunca corta nada; `scripts/corrigir-plugins.mjs` faz o Android anunciar as várias como imagem, e não como arquivo qualquer. O corpo é em Newsreader, porque a Cormorant é fina demais para ler de longe.
- **Pinturas ficam em JPG.** A conversão das 371 para WebP foi testada em 24 de dezembro de 2026: economizava 5 MB em 63 e perdia detalhe.
- **Nada do que a pessoa escreveu se perde calado.** O que fica guardado tem uma fonte só, em `src/app/useAppData.ts`. Se não couber no aparelho, o app avisa; se um texto guardado não abrir, o original fica separado em `danificado` e vai na cópia de segurança.
- Commits sem menção ao Claude e sem linha Co-Authored-By.

## Primeiros passos

1. Fechar as decisões em aberto: calendário do Brasil ou geral, latim lado a lado, quem revisa.
2. O autor escreve à Editora Ave-Maria e à CNBB (Edições CNBB) pedindo autorização, explicando que o projeto não tem fins lucrativos. A publicação na loja espera a resposta.
3. Colocar em `exemplos/` os cartões de dia que servem de referência.
4. Montar a lista do conteúdo da primeira versão e conferir os direitos de cada item.
5. Definir a direção visual com duas ou três telas de estudo: calendário, cartão do dia e uma animação.
6. Criar o repositório e a base do projeto.

## Estado atual

Implementado em 12 de dezembro de 2026: o calendário litúrgico e o cartão do dia, em React, TypeScript e Vite.

- `npm install`, depois `npm run dev` para abrir; `npm test` roda os testes; `npm run build` gera a versão final.
- **Calendário gerado por regra** (`src/liturgy/`): Páscoa por cálculo, tempos, semanas, cores (inclusive o rosa do Gaudete e do Laetare), precedência entre domingo, solenidade, festa e memória, e transferências. Segue o calendário do Brasil, como sugerido: Epifania, Ascensão, São Pedro e São Paulo, Assunção e Todos os Santos no domingo; Aparecida como solenidade. Conferido em dezembro de 2026 com o Calendário Próprio do Brasil (3ª edição do Missal Romano), com as comunicações da CNBB e das dioceses e com o gcatholic.org; a Imaculada Conceição fica em 8 de dezembro mesmo quando cai no domingo. A cada ano, vale comparar com o Diretório Litúrgico novo.
- **Cartão do dia** (`src/content/`): cada dia busca o texto nesta ordem: texto escrito para a data (`byDate.ts`), texto da celebração, que vale para todos os anos (`byCelebration.ts`), e por fim um texto do tempo litúrgico com uma prática do dia (`fallback.ts`). Assim nenhum dia fica vazio.
- **Lista de Igrejas**: Overture Maps Foundation, com dados de Meta, Microsoft e Foursquare (CDLA-Permissive 2.0 e Apache 2.0), versão 2026-12-16.0, filtrada e corrigida por `scripts/paroquias/limpar.py`.
- **Imagens**: pinturas tradicionais e fotografias do Wikimedia Commons, em domínio público, CC0, CC BY ou CC BY-SA (estas com o crédito também na imagem compartilhada, por `src/content/artCredit.ts`), em `public/imagens/`, com título, autor, data e origem em `src/content/images.ts` e `src/content/art/`; o crédito aparece no cartão e na página do santo. Onde não há pintura, o medalhão usa os desenhos próprios em SVG (`src/components/Illustration.tsx`).
- **Arte dentro das cenas** (domínio público, Wikimedia Commons, em `scripts/igreja/arte`): o quadro de Nossa Senhora é a Virgem Maria do Políptico de Gante, de Jan van Eyck (1432). As imagens esculpidas, o Calvário, os vitrais e a rosácea são modelados e desenhados pelos próprios scripts. As dez janelas da nave são vitrais desenhados em `scripts/igreja/windows.py`, por onde entra a luz colorida: de um lado Anunciação, Natal, Apresentação, Batismo do Senhor e São José; do outro, Bom Pastor, Eucaristia, Ressurreição, Pentecostes e Assunção.
- **Especial da época** (`src/specials/`): espaço temporário para as grandes festas, com popup ao abrir o app, faixa na aba Hoje e tela própria. O primeiro é o de Natal e Ano Novo (de 16 de dezembro à Epifania). Ele aparece e some pela data, sem atualização, e volta no ano seguinte. Cada fase tem um aviso, mostrado uma vez só, para não insistir. Para a próxima festa: criar uma pasta ao lado de `natal/` com período, avisos e partes, montadas com os blocos de `types.ts` (perguntas, roteiro, orações guiadas, dias de Missa, leitura, canto, músicas, atalhos), e incluí-la na lista de `index.ts`. Os `momentos` dizem em que horas o cartão "Para agora" abre uma oração do especial.
- **Oração na mesa** (`naMesa` numa oração guiada, `src/components/prayers/TableGuide.tsx`): tela cheia, letra grande, quem fala em cada passo e um parágrafo da leitura por tela. O presépio acompanha a oração, e o Menino chega com um toque na manjedoura; na noite de Natal ele fica também no presépio da casa. A música para quando se passa ao passo seguinte.
- **Cantos litúrgicos** (`src/chants/catalog.ts`, `public/cantos`): gravações de coro ou de conjunto vocal, em domínio público, CC BY ou CC BY-SA, agrupadas por tempo do ano, com a letra em latim e português (`src/chants/lyrics`). O intérprete, a licença e a origem aparecem em "Fontes", na página de cada canto. As músicas de compositores vivos ficam em `src/chants/outside.ts` e só abrem no YouTube, nas gravações da editora.
- **Canções de Natal** (`src/chants/carols.ts`, `public/musicas`): "Noite feliz" (Richard M. S. Irwin, CC BY-SA 4.0) e "Carol of the Bells" (Banda da Força Aérea dos Estados Unidos, domínio público), só instrumentais. Ficam no especial de Natal, separadas dos cantos litúrgicos.
- **Encontros com os santos** (`src/saints/encontros/`): `capas/` (o que aparece na lista e na capa) e `historias/` (as telas, carregadas só ao abrir), um arquivo por módulo de santos; `doors.ts` tem as portas. Os testes conferem tamanho, voz e se todo santo tem capa. `provas.json` guarda, para cada frase, o trecho da vida do santo que a sustenta: ao mudar uma vida, o teste avisa se alguma frase perdeu o apoio.
- **Rostos e luzes das pinturas** (`scripts/rostos/rostos.py`): acha o rosto em cada pintura, recorta a miniatura (`public/imagens/rostos/`) e tira dela as três cores de fundo (`src/content/art/luzes.ts`). Quando o rosto sai errado, corrija em `ajustes.json` com `[x%, y%, largura%]`. Rode de novo ao trocar uma pintura: `python scripts/rostos/rostos.py` (precisa de opencv, numpy e pillow).
- **Caminhos** (`src/paths/`): uma ideia por tela, para a primeira Missa, voltar, ser batizado, começar a rezar, a visita ao sacrário e a véspera da prova.
- **Perguntas** (`src/questions/`), **Jesus olhou para eles** (`src/gospel/`), **Que imagem é esta?** (`src/iconography/`), **Rezar por alguém** (`src/intentions/`) e **telefones de ajuda** (`src/help/`): textos próprios, cada um com as fontes que foram abertas.
- **Dados da pessoa.** Os nomes por quem ela reza não entram na cópia em arquivo. "Apagar tudo" limpa também os arquivos compartilhados. O backup automático do Android fica desligado.
- **Celular antigo.** O app precisa do WebView 111 ou mais novo; abaixo disso mostra `public/atualizar.html`.
- **Conferência do conteúdo** (dezembro de 2026): as vidas dos santos foram relidas e quase todas comparadas com pelo menos uma fonte externa (Santa Sé, CNBB, dioceses, ordens religiosas, enciclopédias), com profundidade desigual; nem toda frase foi conferida. As citações do Lecionário dos domingos, dos dias de semana e das principais celebrações foram comparadas com os índices do catholic-resources.org. Falta a revisão por um padre ou catequista, prevista em "Revisão do conteúdo".

O material do "Ordo Doméstica" em `exemplos/` é produto comprado e licenciado para uso pessoal: serve só de referência de estética. As imagens e os textos dele não entram no app, e a pasta fica fora do git.

## Build para Android e iOS

O código vai direto para o `main` de github.com/m0ndr4g0n/claritas. A cada push, o GitHub Actions roda três workflows:

- **CI** (`.github/workflows/ci.yml`): lint, testes e build, depois um APK de teste, que fica nos artefatos da execução com o nome `Claritas-debug-apk`.
- **iOS** (`.github/workflows/ios.yml`): compila num Mac do GitHub e gera um `.ipa` sem assinatura (`Claritas-ios-unsigned-ipa`). Depois, no mesmo Mac, abre o app num iPhone simulado, confere que ele não fecha sozinho e guarda uma captura da tela (`Claritas-ios-simulador-captura`). Às vezes o GitHub não tem Mac livre e desiste depois de 15 minutos; nesse caso, `ios-de-novo.yml` pede outra vez, até cinco tentativas. O `.ipa` sem assinatura não instala num iPhone comum: para a App Store falta uma conta de desenvolvedor da Apple e a assinatura.
- **Release** (`.github/workflows/release.yml`): roda com uma tag `v*`. Testa, gera o AAB (para a Play Store) e o APK assinados e publica os dois num release do GitHub. A versão vem da tag e o código da versão é o número de commits do `main`; tags com sufixo (`v1.0.0-rc.1`) viram pré-release.

```bash
git tag v1.0.0 && git push origin v1.0.0
```

Antes do primeiro release, crie a chave de upload e grave os segredos no GitHub:

```bash
bash scripts/setup-signing.sh --github
```

A chave fica em `~/.local/share/claritas-tools/signing/`. Guarde uma cópia dela e da senha fora do computador. Para gerar o mesmo pacote localmente: `bash scripts/build-release.sh 1.0.0`. Para ensaiar o pipeline sem publicar nada: `gh workflow run release.yml -f version=0.0.0-ensaio`.

Com o segredo `PLAY_SERVICE_ACCOUNT_JSON`, o release também envia o AAB à Play Console como rascunho na faixa interna (as variáveis `PLAY_TRACK` e `PLAY_STATUS` mudam isso). O ícone e a abertura do iOS saem de `resources/icon.svg`.

## Pastas

- `exemplos/`: referências enviadas pelo autor (cartões de dia, imagens, textos). Fora do git.
- `src/liturgy/`: cálculo do calendário litúrgico, com testes.
- `src/content/`: textos dos cartões.
- `src/specials/`: especiais temporários das festas.
- `src/saints/`: as vidas (`data/`) e os encontros (`encontros/`).
- `src/components/`: telas, uma pasta por assunto.
- `loja/`: textos e roteiro da Play Store, e a lista do que precisa de leitura humana.
