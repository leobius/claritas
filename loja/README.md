# Claritas na Play Store

Tudo o que a Play Console pede, pronto para copiar e colar.

| Arquivo | Para quê |
|---|---|
| `teste-interno.md` | Passo a passo para padres e catequistas instalarem pela loja, e a mensagem de convite |
| `ficha.md` | Nome, descrições, categoria, contato e notas da versão |
| `conteudo-do-app.md` | Respostas dos formulários de política |
| `imagens/` | Ícone 512, imagem de destaque 1024 × 500 e 8 capturas 1080 × 1920 |

## Dados do app

- ID do pacote: **`com.leobius.claritas`** (não dá para mudar depois do primeiro envio)
- Pacote para enviar: `dist-apk/Claritas-<versão>.aab`, gerado por `bash scripts/build-release.sh <versão>`
- Política de privacidade: `https://leobius.com.br/claritas/privacidade`
- Contato: `contato@leobius.com.br`

## Ordem

1. Criar o app na Play Console: idioma pt-BR, tipo App, Gratuito.
2. **Teste interno**: enviar o AAB e convidar quem vai revisar (`teste-interno.md`). Não precisa da ficha nem dos formulários.
3. Corrigir o que os revisores apontarem e enviar uma versão nova. O código da versão sobe sozinho, porque é o número de commits.
4. Preencher a ficha e os formulários (`ficha.md` e `conteudo-do-app.md`).
5. Promover a versão revisada para **Produção** e enviar para análise do Google.
