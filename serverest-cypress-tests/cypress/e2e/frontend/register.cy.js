/// <reference types="cypress" />

import RegisterPage from '../../pages/RegisterPage'
import AdminPage from '../../pages/AdminPage'

describe('Frontend - Cadastro de Usuário', () => {
  const registeredUsers = []

  afterEach(() => {
    const apiUrl = Cypress.env('apiUrl')
    registeredUsers.forEach((email) => {
      cy.request({
        method: 'GET',
        url: `${apiUrl}/usuarios`,
        qs: { email },
        failOnStatusCode: false
      }).then((response) => {
        if (response.body.quantidade > 0) {
          const userId = response.body.usuarios[0]._id
          cy.apiDeleteUser(userId)
        }
      })
    })
    registeredUsers.length = 0
  })

  beforeEach(() => {
    RegisterPage.visit()
  })

  context('Cadastro de usuário administrador com dados válidos', () => {
    it('deve cadastrar um novo admin e redirecionar para o painel administrativo', () => {
      const timestamp = Date.now()
      const newUser = {
        nome: `Admin Cypress ${timestamp}`,
        email: `admin.cypress.${timestamp}@serverest.dev`,
        password: 'senha@segura123',
        administrador: 'true'
      }

      registeredUsers.push(newUser.email)

      RegisterPage.registerUser(newUser)

      AdminPage.validateOnAdminPage()
      AdminPage.validateWelcomeMessage(newUser.nome)
    })
  })

  context('Cadastro com email já existente', () => {
    it('deve exibir mensagem de erro ao tentar cadastrar email duplicado', () => {
      const timestamp = Date.now()
      const existingUser = {
        nome: `Duplicado Cypress ${timestamp}`,
        email: `duplicado.cypress.${timestamp}@serverest.dev`,
        password: 'senha@123',
        administrador: 'true'
      }

      registeredUsers.push(existingUser.email)

      // Cria o usuário pela primeira vez via API
      cy.apiCreateUser(existingUser).then((response) => {
        expect(response.status).to.eq(201)
      })

      // Tenta cadastrar novamente via frontend
      RegisterPage.registerUser(existingUser)

      RegisterPage.validateAlertMessage('Este email já está sendo usado')
    })
  })

  context('Validação de campos obrigatórios no cadastro', () => {
    it('deve impedir o envio do formulário quando campos obrigatórios estão vazios', () => {
      RegisterPage.submit()

      cy.url().should('include', '/cadastrarusuarios')

      RegisterPage.inputName.then(($el) => {
        expect($el[0].validationMessage).to.not.be.empty
      })
    })
  })
})
