/**
 * Custom Commands para o projeto ServeRest
 *
 * Encapsula operações repetitivas de API,
 * promovendo reuso e legibilidade nos testes.
 */

const API_URL = Cypress.env('apiUrl')

// ─── Helpers ───────────────────────────────────────────────

/**
 * Gera dados dinâmicos de usuário com timestamp para evitar conflitos.
 */
Cypress.Commands.add('generateUniqueUser', (isAdmin = true) => {
  const timestamp = Date.now()
  return cy.wrap({
    nome: `QA Tester ${timestamp}`,
    email: `qa.tester.${timestamp}@serverest.dev`,
    password: 'teste@123',
    administrador: isAdmin ? 'true' : 'false'
  })
})

// ─── API Commands ──────────────────────────────────────────

/**
 * Realiza login via API e retorna o token de autorização.
 * Uso: cy.apiLogin(email, password).then(token => { ... })
 */
Cypress.Commands.add('apiLogin', (email, password) => {
  return cy.request({
    method: 'POST',
    url: `${API_URL}/login`,
    body: { email, password },
    failOnStatusCode: false
  }).then((response) => {
    if (response.status === 200) {
      return response.body.authorization
    }
    return null
  })
})

/**
 * Cria um usuário via API.
 * Retorna o response completo para validação.
 */
Cypress.Commands.add('apiCreateUser', (userData) => {
  return cy.request({
    method: 'POST',
    url: `${API_URL}/usuarios`,
    body: userData,
    failOnStatusCode: false
  })
})

/**
 * Remove um usuário via API pelo ID.
 */
Cypress.Commands.add('apiDeleteUser', (userId) => {
  return cy.request({
    method: 'DELETE',
    url: `${API_URL}/usuarios/${userId}`,
    failOnStatusCode: false
  })
})

/**
 * Cria um produto via API (requer token de admin).
 */
Cypress.Commands.add('apiCreateProduct', (productData, token) => {
  return cy.request({
    method: 'POST',
    url: `${API_URL}/produtos`,
    headers: { Authorization: token },
    body: productData,
    failOnStatusCode: false
  })
})

/**
 * Remove um produto via API pelo ID (requer token de admin).
 */
Cypress.Commands.add('apiDeleteProduct', (productId, token) => {
  return cy.request({
    method: 'DELETE',
    url: `${API_URL}/produtos/${productId}`,
    headers: { Authorization: token },
    failOnStatusCode: false
  })
})
