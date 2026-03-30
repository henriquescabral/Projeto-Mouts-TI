/// <reference types="cypress" />

describe('API - Login (/login)', () => {
  const API_URL = Cypress.env('apiUrl')
  let testUser

  before(() => {
    cy.generateUniqueUser(true).then((user) => {
      testUser = user
      cy.apiCreateUser(user).then((response) => {
        expect(response.status).to.eq(201)
      })
    })
  })

  after(() => {
    cy.request({
      method: 'GET',
      url: `${API_URL}/usuarios`,
      qs: { email: testUser.email }
    }).then((response) => {
      if (response.body.quantidade > 0) {
        cy.apiDeleteUser(response.body.usuarios[0]._id)
      }
    })
  })

  context('POST /login - Autenticação com credenciais válidas', () => {
    it('deve retornar status 200, mensagem de sucesso e um token Bearer válido', () => {
      cy.request({
        method: 'POST',
        url: `${API_URL}/login`,
        body: {
          email: testUser.email,
          password: testUser.password
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('message', 'Login realizado com sucesso')
        expect(response.body).to.have.property('authorization')
        expect(response.body.authorization).to.include('Bearer')
      })
    })
  })

  context('POST /login - Autenticação com credenciais inválidas', () => {
    it('deve retornar status 401 e mensagem de email/senha inválidos', () => {
      cy.request({
        method: 'POST',
        url: `${API_URL}/login`,
        body: {
          email: testUser.email,
          password: 'senhaIncorreta999'
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(401)
        expect(response.body).to.have.property('message', 'Email e/ou senha inválidos')
      })
    })
  })

  context('POST /login - Validação de schema do request', () => {
    it('deve retornar status 400 ao omitir campos obrigatórios do payload', () => {
      cy.request({
        method: 'POST',
        url: `${API_URL}/login`,
        body: {},
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(400)
        expect(response.body).to.have.property('email', 'email é obrigatório')
        expect(response.body).to.have.property('password', 'password é obrigatório')
      })
    })
  })
})
