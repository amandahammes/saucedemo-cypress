# Plano de Testes

## 1 . Objetivo
Automatizar os cenários das funcionalidades de login, logout, compra e validações de erro da aplicação SauceDemo.

---

## 2 . Escopo da Automação

- Login Válido
- Login inválido (usuário bloqueado, usuário inválido, senha inválida, ausência de senha)
- Logout
- Fluxo de compra completo
- Validação da obrigatoriedade dos campos de checkout
- Persistência de itens no carrinho após logout
- Limpar dados do carrinho (Reset app State)

---

## 3 . Ambiente de testes

- **URL** https://www.saucedemo.com
- Navegador: Google Chrome (versão 142.0.7444.176 64 bits)
- Ferramenta: Cypress 

## 4 . Casos de Teste

### **Login**

#### **CT-001 – Login Válido**
Ações:
1. Acessar página SauceDemo
2. Preencher usuário e senha
3. Clicar em login
4. Validar elemento da página Produtos

#### **CT-002 – Realizar logout**
Ações:
1. Estar logado
2. Abrir menu lateral
3. Clicar em Logout
4. Validar carregamento da página de login

#### **CT-003 – Login com usuário bloqueado**
Ações:
1. Acessar página SauceDemo
2. Preencher usuário e senha com informações de usuário bloqueado
3. Clicar em login
4. Validar mensagem de erro de usuário bloqueado.

#### **CT-004 – Login sem senha**
Ações:
1. Acessar página SauceDemo
2. Preencher usuário sem senha
3. Clicar em login
4. Validar mensagem de erro: "Password is required"

#### **CT-005 – Login com usuário inválido**
Ações:
1. Acessar página SauceDemo
2. Preencher usuário com informação errada e senha
3. Clicar em login
4. Validar mensagem de erro: "Username and password do not match"

#### **CT-006 – Login com usuário bloqueado**
Ações:
1. Acessar página SauceDemo
2. Preencher usuário e senha com informações de usuário bloqueado
3. Clicar em login
4. Validar mensagem de erro de usuário bloqueado.

### **Checkout**

#### **CT-007 – Compra de um item**
Ações:
1. Acessar página SauceDemo
2. Realizar login válido
3. Selecionar produto
4. Visualizar carrinho
5. Clicar em checkout
6. Preencher informações compra
7. Confirmar compra
8. Validar confirmação da compra

#### **CT-008 – Compra de dois itens**
Ações:
1. Acessar página SauceDemo
2. Realizar login válido
3. Selecionar produtos
4. Visualizar carrinho
5. Clicar em checkout
6. Preencher informações compra
7. Validar calculo compra
8. Confirmar compra
9. Validar confirmação da compra

#### **CT-009 – Compra de todos os itens**
Ações:
1. Acessar página SauceDemo
2. Realizar login válido
3. Selecionar todos os produtos
4. Visualizar carrinho
5. Clicar em checkout
6. Preencher informações compra
7. Validar calculo compra
8. Confirmar compra
9. Validar confirmação da compra

#### **CT-010 – Checkout sem First Name**
Ações:
1. Acessar página SauceDemo
2. Realizar login válido
3. Selecionar produto
4. Visualizar carrinho
5. Clicar em checkout
6. Preencher informações compra sem First Name
7. Confirmar compra
8. Validar mensagem de erro: "First Name is required"

#### **CT-011 – Checkout sem Last Name**
Ações:
1. Acessar página SauceDemo
2. Realizar login válido
3. Selecionar produto
4. Visualizar carrinho
5. Clicar em checkout
6. Preencher informações compra sem Last Name
7. Confirmar compra
8. Validar mensagem de erro: "Last Name is required"

#### **CT-012 – Checkout sem Postal Code**
Ações:
1. Acessar página SauceDemo
2. Realizar login válido
3. Selecionar produto
4. Visualizar carrinho
5. Clicar em checkout
6. Preencher informações compra sem Postal Code
7. Confirmar compra
8. Validar mensagem de erro: "Postal Code is required"

#### **CT-013 – Checkout sem Itens no Carrinho**
Ações:
1. Acessar página SauceDemo
2. Realizar login válido
3. Visualizar carrinho
4. Clicar em checkout
5. Preencher informações compra
6. Confirmar compra
7. Validar mensagem de erro: "There are no items in the cart"

#### **CT-014 – Acrescentar itens em compra após realizar logout/login**
Ações:
1. Acessar página SauceDemo
2. Realizar login válido
3. Selecionar produto
4. Realizar logout
5. Realizar login válido com mesmo usuário
6. Acrescentar outro produto ao carrinho
7. Visualizar carrinho com dois itens
8. Clicar em checkout
9. Preencher informações de checkout
10. Confirmar compra
11. Validar mensagem de compra realizada com sucesso

#### **CT-015 – Resetar itens no carrinho com Reset App State**
Ações:
1. Acessar página SauceDemo
2. Realizar login válido
3. Selecionar produto
4. Visualizar carrinho
5. Clicar em Reset App State
6. Validar que não existem itens no carrinho

#### **CT-016 – Selecionar item pela página de descrição do item**
Ações:
1. Acessar página SauceDemo
2. Realizar login válido
3. Ir para página do produto a ser comprado
4. Selecionar produto
5. Visualizar carrinho
6. Clicar em checkout
7. Preencher informações compra sem First Name
8. Confirmar compra
9. Validar mensagem de compra realizada com sucesso

#### **CT-017 – Voltar do carrinho com compras para página de Produtos com botão All Itens**
Ações:
1. Acessar página SauceDemo
2. Realizar login válido
3. Selecionar produto
4. Visualizar carrinho
5. Voltar para página de Produtos pelo botão All Itens
6. Selecionar mais um produto
7. Visualizar carrinho
8. Clicar em checkout
9. Preencher informações compra
10. Confirmar compra
11. Validar mensagem de compra realizada com sucesso


