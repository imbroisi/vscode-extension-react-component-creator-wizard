# Como publicar

O pacote da ferramenta de publicação é `@vscode/vsce`. O comando global antigo `vsce` não deve ser usado.

Publisher: `LuizImbroisi`  
Extensão: `vscode-extension-react-component-structure`  
Página no Marketplace: https://marketplace.visualstudio.com/items?itemName=LuizImbroisi.vscode-extension-react-component-structure

Rode os comandos na raiz deste projeto. Não é preciso instalar nada globalmente.

## 1. Subir a versão

Em `package.json`, o campo `version` precisa ser maior do que a versão que já está no Marketplace. O Marketplace recusa republicar o mesmo número.

## 2. Gerar o pacote

```bash
npx @vscode/vsce package
```

Esse comando compila a extensão (`npm run compile`) e cria o arquivo:

`vscode-extension-react-component-structure-<version>.vsix`

## 3. Enviar para o Marketplace

Abra https://marketplace.visualstudio.com/manage e entre com a conta Microsoft do publisher `LuizImbroisi`.

1. Clique em **Luiz Imbroisi** no topo, se você já estiver dentro da extensão.
2. Na linha **React Create Component Wizard**, abra o menu **...** e escolha **Edit**.
3. No passo do arquivo, troque o `.vsix` pelo arquivo gerado no passo anterior e salve.

A aba **Acquisition** só mostra estatísticas. Ela não tem botão de atualizar. A aba **Manage** lista as versões já publicadas. O envio do arquivo novo é pelo **Edit**.

## Publicar pelo terminal

Os Personal Access Tokens globais do Azure DevOps deixam de funcionar em 1 de dezembro de 2026. Até lá, o terminal ainda publica com um token:

1. Crie um token em https://dev.azure.com com a organização **All accessible organizations** e o escopo **Marketplace (Manage)**.
2. O passo a passo oficial está em https://code.visualstudio.com/api/working-with-extensions/publishing-extension#get-a-personal-access-token

```bash
npx @vscode/vsce login LuizImbroisi
npx @vscode/vsce publish
```

O login pede o token. `publish` envia a versão que já está em `package.json`.

Não use `npx @vscode/vsce publish patch` (nem `minor` ou `major`) se a versão já foi alterada no `package.json`. Esses comandos mudam a versão de novo e criam um commit e uma tag no git.
