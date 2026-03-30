/// <reference types="cypress" />

describe('API - Usuários (/usuarios)', () => {
  const API_URL = Cypress.env('apiUrl')

  context('POST /usuarios - Criação de usuário com dados válidos', () => {
    let createdUserId

    afterEach(() => {
      if (createdUserId) {
        cy.apiDeleteUser(createdUserId)
      }
    })

    it('deve cadastrar um novo usuário e retornar status 201 com o ID gerado', () => {
      const timestamp = Date.now()
      const newUser = {
        nome: `API User ${timestamp}`,
        email: `api.user.${timestamp}@serverest.dev`,
        password: 'teste@123',
        administrador: 'true'
      }

      cy.request({
        method: 'POST',
        url: `${API_URL}/usuarios`,
        body: newUser
      }).then((response) => {
        expect(response.status).to.eq(201)
        expect(response.body).to.have.property('message', 'Cadastro realizado com sucesso')
        expect(response.body).to.have.property('_id').that.is.a('string').and.is.not.empty

        createdUserId = response.body._id
      })
    })
  })

  context('GET /usuarios - Listagem e busca de usuários', () => {
    let setupUserId

    before(() => {
      cy.generateUniqueUser(false).then((user) => {
        cy.apiCreateUser(user).then((response) => {
          setupUserId = response.body._id
        })
      })
    })

    after(() => {
      if (setupUserId) {
        cy.apiDeleteUser(setupUserId)
      }
    })

    it('deve listar usuários cadastrados com a estrutura de resposta correta', () => {
      cy.request({
        method: 'GET',
        url: `${API_URL}/usuarios`
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('quantidade').that.is.a('number')
        expect(response.body).to.have.property('usuarios').that.is.an('array')

        if (response.body.usuarios.length > 0) {
          const user = response.body.usuarios[0]
          expect(user).to.have.all.keys('nome', 'email', 'password', 'administrador', '_id')
        }
      })
    })

    it('deve buscar um usuário específico pelo ID e retornar seus dados', () => {
      cy.request({
        method: 'GET',
        url: `${API_URL}/usuarios/${setupUserId}`
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('_id', setupUserId)
        expect(response.body).to.have.property('nome').that.is.a('string')
        expect(response.body).to.have.property('email').that.is.a('string')
        expect(response.body).to.have.property('administrador')
      })
    })
  })

  context('DELETE /usuarios/:id - Remoção de usuário', () => {
    it('deve remover um usuário existente e retornar status 200', () => {
      const timestamp = Date.now()
      const tempUser = {
        nome: `Temp Delete ${timestamp}`,
        email: `temp.delete.${timestamp}@serverest.dev`,
        password: 'teste@123',
        administrador: 'false'
      }

      cy.apiCreateUser(tempUser).then((createResponse) => {
        expect(createResponse.status).to.eq(201)
        const userId = createResponse.body._id

        cy.request({
          method: 'DELETE',
          url: `${API_URL}/usuarios/${userId}`
        }).then((deleteResponse) => {
          expect(deleteResponse.status).to.eq(200)
          expect(deleteResponse.body).to.have.property('message', 'Registro excluído com sucesso')
        })

        cy.request({
          method: 'GET',
          url: `${API_URL}/usuarios/${userId}`,
          failOnStatusCode: false
        }).then((getResponse) => {
          expect(getResponse.status).to.eq(400)
          expect(getResponse.body).to.have.property('message', 'Usuário não encontrado')
        })
      })
    })
  })
})
