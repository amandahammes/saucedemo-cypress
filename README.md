# Automação SauceDemo com Cypress

<p align="center"> <img src="saucedemo-logo.png" width="500px"> </p>

## Projeto 
[Plano de testes do projeto](planodetestes.md)

Link da aplicação testada: [Saucedemo](https://www.saucedemo.com/)

## Clonar o Projeto
- Para realizar o clone do projeto, clique em clone, escolha a forma que deseja fazer a clonagem (se por SSH ou HTTPS),
  no seu ambiente local de trabalho, abra o terminal, e cole o seguinte código `git clone [cole-o-link-copiado-aqui]` e execute o comando;
- Após o clone do projeto, acesse o diretório recém clonado;

> Primeiro verique abaixo os seguintes comandos para inicializar o cypress

- Certifique de limpar o cache com o seguinte comando: `$ npm cache clean --force`

Em seguida:

- adicione o pacote Node.js `$ npm install`

- Verifique se o pacote node.js foi instalado com sucesso, segue abaixo informações:

>**Instalações necessárias** 
---
>Verificar as versões:</br>
`node -v`</br>
`npm -v`

![Node](https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Node.js_logo.svg/80px-Node.js_logo.svg.png)
[](https://nodejs.org/en) versão utilizada: `v22.11.0`

![NPM](https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Npm-logo.svg/80px-Npm-logo.svg.png?20140904162625)
[](https://docs.npmjs.com/) versão utilizada `v10.9.0`


>Inicializar o Node.js - `npm init -y`

---
<p align="left" href="https://docs.cypress.io/guides/overview/why-cypress"> <img src="https://www.cypress.io/_astro/cypress-logo.D87396b0.svg" min-width="100px" max-width="40px" width="80px"> Se necessário, instalar as depedências do cypress dentro do diretório do Projeto:</br></p>

>versão utilizada `v15.7.0` 

Para verificar versão do Cypress, digite no terminal:

>`npx cypress --version`

---
**Obs:** Recomendado utilizar as mesmas versões citadas acima, para evitar incompatibilidade com as versões do projeto.

## Documentação Cypress 

[Framework Cypress](https://docs.cypress.io/guides/getting-started/installing-cypress)


## Ferramentas utilizadas

[mocha-junit-reporter](https://www.npmjs.com/package/mocha-junit-reporter)

>versão utilizada `v^2.2.1` 

## Iniciando o cypress

Algumas configurações antes de executar a automação: </br>

- Caso não tenha feito o passo descrito anteriormente, execute o comando `npm install` ou `npm i`, na raiz do projeto para atualizar as dependências;

- Execute o comando $ `npm run cy:open:chrome` - abrirá a aplicação do Cypress com o navegador chrome;

- Execute o comando $ `npm run cy:run:chrome` - gerará relatório de testes;

