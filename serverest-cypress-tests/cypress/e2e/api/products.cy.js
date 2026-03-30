/// <reference types="cypress" />

describe('API - Produtos (/produtos)', () => {
  const API_URL = Cypress.env('apiUrl')
  let adminToken
  let adminUser
  let adminUserId

  before(() => {
    // Setup: cria usuário admin e obtém token de autenticação
    cy.generateUniqueUser(true).then((user) => {
      adminUser = user
      cy.apiCreateUser(user).then((response) => {
        adminUserId = response.body._id
        cy.apiLogin(user.email, user.password).then((token) => {
          adminToken = token
        })
      })
    })
  })

  after(() => {
    // Cleanup: remove o usuário admin
    if (adminUserId) {
      cy.apiDeleteUser(adminUserId)
    }
  })

  context('POST /produtos - Cadastro de produto com autenticação válida', () => {
    let createdProductId

    afterEach(() => {
      // Cleanup: remove o produto criado
      if (createdProductId) {
        cy.apiDeleteProduct(createdProductId, adminToken)
      }
    })

    it('deve cadastrar um produto e retornar status 201 com o ID gerado', () => {
      const timestamp = Date.now()
      const product = {
        nome: `Produto API ${timestamp}`,
        preco: 1250,
        descricao: 'Produto criado via teste automatizado de API',
        quantidade: 100
      }

      cy.request({
        method: 'POST',
        url: `${API_URL}/produtos`,
        headers: { Authorization: adminToken },
        body: product
      }).then((response) => {
        expect(response.status).to.eq(201)
        expect(response.body).to.have.property('message', 'Cadastro realizado com sucesso')
        expect(response.body).to.have.property('_id').that.is.a('string').and.is.not.empty

        createdProductId = response.body._id
      })
    })
  })

  context('GET /produtos - Listagem e busca de produtos', () => {
    let setupProductId

    before(() => {
      // Cria um produto para os cenários de busca
      const timestamp = Date.now()
      cy.apiCreateProduct(
        {
          nome: `Busca Produto ${timestamp}`,
          preco: 500,
          descricao: 'Produto para teste de busca',
          quantidade: 10
        },
        adminToken
      ).then((response) => {
        setupProductId = response.body._id
      })
    })

    after(() => {
      if (setupProductId) {
        cy.apiDeleteProduct(setupProductId, adminToken)
      }
    })

    it('deve listar produtos com a estrutura de resposta correta', () => {
      cy.request({
        method: 'GET',
        url: `${API_URL}/produtos`
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('quantidade').that.is.a('number').and.is.greaterThan(0)
        expect(response.body).to.have.property('produtos').that.is.an('array').and.is.not.empty

        // Valida o contrato/schema do objeto produto
        const product = response.body.produtos[0]
        expect(product).to.have.all.keys('nome', 'preco', 'descricao', 'quantidade', '_id')
        expect(product.preco).to.be.a('number')
        expect(product.quantidade).to.be.a('number')
      })
    })

    it('deve buscar um produto específico pelo ID', () => {
      cy.request({
        method: 'GET',
        url: `${API_URL}/produtos/${setupProductId}`
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('_id', setupProductId)
        expect(response.body).to.have.property('nome').that.is.a('string')
        expect(response.body).to.have.property('preco').that.is.a('number')
        expect(response.body).to.have.property('descricao')
        expect(response.body).to.have.property('quantidade')
      })
    })
  })

  context('POST /produtos - Cadastro sem token de autenticação', () => {
    it('deve retornar status 401 ao tentar cadastrar produto sem token', () => {
      const product = {
        nome: `Produto Sem Auth ${Date.now()}`,
        preco: 100,
        descricao: 'Tentativa sem autenticação',
        quantidade: 1
      }

      cy.request({
        method: 'POST',
        url: `${API_URL}/produtos`,
        body: product,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(401)
        expect(response.body).to.have.property(
          'message',
          'Token de acesso ausente, inválido, expirado ou usuário do token não existe mais'
        )
      })
    })
  })
})
