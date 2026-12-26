# Rotas do servidor

O formato exato de cada pedido e resposta está em `src/cloud/contract.ts`, que o app e o servidor dividem. Aqui está o que os tipos não dizem.

Toda rota pede `Authorization: Bearer <token do Firebase>`. As datas vão em ISO 8601, no horário UTC. Um erro volta como `{ "erro": "<código>" }`.

## Quem pode

- **Conta:** basta o token.
- **Perfil:** já escolheu o nome e aceitou os termos.
- **Escrever:** tem perfil e não está suspenso.
- **Publicar:** além disso, confirmou o e-mail. Quem entra com o Google já chega confirmado.
- **Moderar:** está na lista de quem modera.

Quem foi suspenso ainda lê, guarda a cópia e apaga a conta, mas não escreve.

## Conta e cópia

| Rota | Pede | O que faz |
|---|---|---|
| `GET /eu` | conta | O perfil, ou 404 `sem-perfil`. |
| `PUT /eu` | conta | Cria ou muda o perfil. Ao criar, `nascimento`, `termos` e `autorizaFe` são obrigatórios. A data confere a idade e não é guardada. `autorizaFe` é a permissão, à parte dos termos, para guardar dados que falam da fé da pessoa. |
| `DELETE /eu` | conta | Apaga tudo o que é da pessoa. Nenhum limite pode impedir. |
| `GET /copia` | perfil | A cópia, ou 404 `nao-encontrado`. `dados` é o texto de `createBackup()`, sem mexer. |
| `PUT /copia` | perfil | Grava a cópia. `base` é a versão que o aparelho leu (0 se nunca leu). Se ela não for a atual, 409 `conflito`. |

## Mural

| Rota | Pede | O que faz |
|---|---|---|
| `GET /intencoes?antes=<cursor>&de=todas\|minhas` | perfil | Das mais novas para as mais antigas, sem as de quem a pessoa bloqueou. |
| `GET /intencoes/:id` | perfil | Um pedido. `autor` é `null` quando a pessoa escolheu não mostrar o nome. |
| `POST /intencoes` | publicar | Devolve o pedido criado. |
| `DELETE /intencoes/:id` | perfil | Apaga o próprio, ou qualquer um, para quem modera. |
| `PUT` e `DELETE /intencoes/:id/reacoes/:tipo` | escrever, perfil | Devolvem a contagem nova. Repetir não muda nada. |
| `GET /intencoes/:id/comentarios` | perfil | Do mais antigo ao mais novo. `autor` é `null` quando quem fez o pedido sem nome comenta nele: a tela diz "Quem pediu". |
| `POST /intencoes/:id/comentarios` | publicar | Devolve o comentário criado. |
| `DELETE /comentarios/:id` | perfil | Apaga o próprio, ou qualquer um, para quem modera. |
| `POST /denuncias` | escrever | Uma por pessoa e alvo. Repetir não dá erro. Quem denuncia deixa de ver aquilo. |
| `GET /bloqueios` | perfil | A lista. `nome` é `null` quando o bloqueio veio de um pedido sem nome. |
| `PUT /bloqueios` | perfil | Num texto assinado, esconde tudo o que é assinado, nos dois sentidos. Num pedido sem nome, esconde só aquele pedido, para não entregar quem o fez. |
| `DELETE /bloqueios/:id` | perfil | Desfaz. |

## Moderação

| Rota | Pede | O que faz |
|---|---|---|
| `GET /moderacao` | moderar | O que foi denunciado, `perigo` primeiro e depois pelo número de denúncias. `semNome` diz que no mural o nome não aparece. |
| `POST /moderacao` | moderar | `manter` arquiva as denúncias. `apagar` tira do ar. `suspender` tira do ar o alvo e o que é assinado, e impede a pessoa de escrever. |

## Limites

Estão em `LIMITS`. `gravacoesPorDia` soma reações, cópias, denúncias e bloqueios. `lotado` quer dizer que o número de contas novas do dia acabou.
