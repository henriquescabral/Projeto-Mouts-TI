[![Badge ServeRest](https://img.shields.io/badge/API-ServeRest-green)](https://github.com/ServeRest/ServeRest/)

# 🧪 ServeRest — Testes E2E Automatizados com Cypress

Projeto de automação de testes E2E para a aplicação [ServeRest](https://serverest.dev/), cobrindo **3 cenários de frontend** e **3 cenários de API** utilizando o framework **Cypress** com **JavaScript**.

---

## 📁 Estrutura do Projeto

```
serverest-cypress-tests/
├── cypress/
│   ├── e2e/
│   │   ├── frontend/
│   │   │   ├── login.cy.js            # Cenários de login via UI
│   │   │   ├── register.cy.js         # Cenários de cadastro de usuário via UI
│   │   │   └── products.cy.js         # Cenários de gestão de produtos via UI
│   │   └── api/
│   │       ├── login.cy.js            # Cenários de autenticação via API
│   │       ├── users.cy.js            # Cenários de CRUD de usuários via API
│   │       └── products.cy.js         # Cenários de CRUD de produtos via API
│   ├── fixtures/
│   │   ├── users.json                 # Massa de dados de usuários
│   │   ├── products.json              # Massa de dados de produtos
│   │   └── messages.json              # Mensagens esperadas para assertivas
│   ├── pages/
│   │   ├── LoginPage.js               # Page Object — Tela de Login
│   │   ├── RegisterPage.js            # Page Object — Tela de Cadastro
│   │   └── AdminPage.js               # Page Object — Painel Administrativo
│   └── support/
│       ├── commands.js                # Custom Commands (API helpers, generators)
│       └── e2e.js                     # Configuração global de suporte
├── cypress.config.js                  # Configuração do Cypress
├── package.json                       # Dependências e scripts
├── .gitignore
└── README.md
```

---

## 🏗️ Padrões de Projeto Adotados

| Padrão | Aplicação |
|---|---|
| **Page Object Model (POM)** | Encapsula elementos e ações de cada página em classes reutilizáveis (`cypress/pages/`) |
| **Custom Commands** | Abstrai operações de API recorrentes (login, CRUD) em `cypress/support/commands.js` |
| **Fixtures** | Centraliza massa de dados estática em `cypress/fixtures/` para fácil manutenção |
| **Data Isolation** | Cada spec cria e limpa seus próprios dados via `before`/`after` hooks — sem dependência entre testes |
| **Unique Test Data** | Utiliza `Date.now()` como sufixo para emails e nomes, evitando conflitos em execuções paralelas |
| **API-first Setup** | Testes de frontend usam a API para setup/teardown, mantendo os cenários focados na validação de UI |

---

## 🎯 Cenários de Teste

### Frontend (E2E)

#### `login.cy.js` — Login
| # | Cenário | Validação |
|---|---------|-----------|
| 1 | Login com credenciais válidas (admin) | Redirecionamento para `/admin`, mensagem de boas-vindas com nome do usuário |
| 2 | Login com credenciais inválidas | Mensagem de erro "Email e/ou senha inválidos", permanece em `/login` |
| 3 | Submissão com campos vazios | Validação nativa do browser impede envio, permanece em `/login` |

#### `register.cy.js` — Cadastro de Usuário
| # | Cenário | Validação |
|---|---------|-----------|
| 1 | Cadastro de admin com dados válidos | Redireciona para `/admin`, exibe nome do novo usuário |
| 2 | Cadastro com email duplicado | Mensagem "Este email já está sendo usado" |
| 3 | Submissão com campos obrigatórios vazios | Validação nativa impede envio, permanece na página |

#### `products.cy.js` — Gestão de Produtos
| # | Cenário | Validação |
|---|---------|-----------|
| 1 | Cadastro de produto com dados válidos | Produto aparece na listagem, URL inclui `/admin/listarprodutos` |
| 2 | Exibição da listagem de produtos | Tabela de produtos visível e acessível |
| 3 | Logout do sistema | Redirecionamento para `/login`, campos de email/senha visíveis |

### API

#### `login.cy.js` — POST /login
| # | Cenário | Validação |
|---|---------|-----------|
| 1 | Login com credenciais válidas | Status `200`, mensagem de sucesso, token Bearer presente |
| 2 | Login com senha incorreta | Status `401`, mensagem "Email e/ou senha inválidos" |
| 3 | Payload vazio (sem email e senha) | Status `400`, mensagens de campos obrigatórios |

#### `users.cy.js` — /usuarios
| # | Cenário | Validação |
|---|---------|-----------|
| 1 | POST — Criação de usuário | Status `201`, mensagem de sucesso, `_id` retornado |
| 2 | GET — Listagem e busca por ID | Status `200`, schema correto (nome, email, password, administrador, _id) |
| 3 | DELETE — Remoção de usuário | Status `200`, mensagem de exclusão, GET subsequente retorna 400 |

#### `products.cy.js` — /produtos
| # | Cenário | Validação |
|---|---------|-----------|
| 1 | POST — Cadastro de produto (autenticado) | Status `201`, mensagem de sucesso, `_id` retornado |
| 2 | GET — Listagem e busca por ID | Status `200`, validação de schema (nome, preco, descricao, quantidade, _id) |
| 3 | POST — Cadastro sem token | Status `401`, mensagem de token ausente/inválido |

---

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18.x
- [npm](https://www.npmjs.com/) >= 9.x

---

## 🚀 Instalação e Execução

```bash
# Clone o repositório
git clone https://github.com/SEU_USUARIO/serverest-cypress-tests.git
cd serverest-cypress-tests

# Instale as dependências
npm install

# Execute todos os testes (headless)
npm run cy:run

# Execute apenas testes de frontend
npm run cy:run:frontend

# Execute apenas testes de API
npm run cy:run:api

# Abra o Cypress Test Runner (modo interativo)
npm run cy:open
```

---

## 📌 Observações

- Os testes utilizam a instância pública do ServeRest (`https://serverest.dev` para API e `https://front.serverest.dev` para frontend).
- Cada spec é **independente**: cria seus dados no `before`/`beforeEach` e limpa no `after`/`afterEach`.
- Timestamps (`Date.now()`) são usados para gerar emails únicos, evitando colisões entre execuções.
- O projeto foi construído seguindo boas práticas de organização, legibilidade e manutenibilidade.

---

## 🛠️ Tecnologias

- **Cypress** 13.x
- **JavaScript** (ES6+)
- **Page Object Model**
- **ServeRest API** (ambiente público)
