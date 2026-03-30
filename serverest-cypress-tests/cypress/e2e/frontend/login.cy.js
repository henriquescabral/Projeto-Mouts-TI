/// <reference types="cypress" />

import LoginPage from '../../pages/LoginPage'
import AdminPage from '../../pages/AdminPage'

describe('Frontend - Login', () => {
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
    const apiUrl = Cypress.env('apiUrl')
    cy.request({
      method: 'GET',
      url: `${apiUrl}/usuarios`,
      qs: { email: testUser.email }
    }).then((response) => {
      if (response.body.quantidade > 0) {
        cy.apiDeleteUser(response.body.usuarios[0]._id)
      }
    })
  })

  beforeEach(() => {
    LoginPage.visit()
  })

  context('Login com credenciais válidas', () => {
    it('deve autenticar o usuário admin e redirecionar para o painel administrativo', () => {
      LoginPage.login(testUser.email, testUser.password)

      AdminPage.validateOnAdminPage()
      AdminPage.validateWelcomeMessage(testUser.nome)
    })
  })

  context('Login com credenciais inválidas', () => {
    it('deve exibir mensagem de erro ao informar email e/ou senha incorretos', () => {
      LoginPage.login('email.invalido@inexistente.com', 'senhaErrada123')

      LoginPage.validateAlertMessage('Email e/ou senha inválidos')
      LoginPage.validateUrl('/login')
    })
  })

  context('Validação de campos obrigatórios', () => {
    it('deve exibir alerta de campo obrigatório ao submeter o formulário vazio', () => {
      LoginPage.submit()

      LoginPage.validateUrl('/login')
      LoginPage.inputEmail.then(($el) => {
        expect($el[0].validationMessage).to.not.be.empty
      })
    })
  })
})
