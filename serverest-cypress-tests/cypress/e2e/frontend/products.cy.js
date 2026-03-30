/// <reference types="cypress" />

import LoginPage from '../../pages/LoginPage'
import AdminPage from '../../pages/AdminPage'

describe('Frontend - Gerenciamento de Produtos', () => {
  let adminUser
  let adminToken

  before(() => {
    cy.generateUniqueUser(true).then((user) => {
      adminUser = user
      cy.apiCreateUser(user).then(() => {
        cy.apiLogin(user.email, user.password).then((token) => {
          adminToken = token
        })
      })
    })
  })

  after(() => {
    const apiUrl = Cypress.env('apiUrl')
    cy.request({
      method: 'GET',
      url: `${apiUrl}/usuarios`,
      qs: { email: adminUser.email }
    }).then((response) => {
      if (response.body.quantidade > 0) {
        cy.apiDeleteUser(response.body.usuarios[0]._id)
      }
    })
  })

  beforeEach(() => {
    LoginPage.visit()
    LoginPage.login(adminUser.email, adminUser.password)
    AdminPage.validateOnAdminPage()
  })

  context('Cadastro de novo produto', () => {
    it('deve cadastrar um produto com dados válidos e exibi-lo na listagem', () => {
      const timestamp = Date.now()
      const product = {
        nome: `Produto Cypress ${timestamp}`,
        preco: 299,
        descricao: 'Produto cadastrado via teste automatizado Cypress',
        quantidade: 15
      }

      AdminPage.registerProduct(product)

      cy.url().should('include', '/admin/listarprodutos')
      AdminPage.validateProductInList(product.nome)

      // Cleanup do produto via API
      const apiUrl = Cypress.env('apiUrl')
      cy.request({
        method: 'GET',
        url: `${apiUrl}/produtos`,
        qs: { nome: product.nome }
      }).then((response) => {
        if (response.body.quantidade > 0) {
          cy.apiDeleteProduct(response.body.produtos[0]._id, adminToken)
        }
      })
    })
  })

  context('Listagem de produtos', () => {
    it('deve exibir a lista de produtos cadastrados no painel administrativo', () => {
      AdminPage.productsList.should('exist').and('be.visible')
      AdminPage.headingWelcome.should('be.visible')
    })
  })

  context('Logout do sistema', () => {
    it('deve realizar logout e redirecionar para a página de login', () => {
      AdminPage.logout()

      cy.url().should('include', '/login')
      LoginPage.inputEmail.should('be.visible')
      LoginPage.inputPassword.should('be.visible')
    })
  })
})
