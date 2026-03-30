/**
 * Page Object: Tela de Login
 * URL: /login
 */
class LoginPage {

  get inputEmail() {
    return cy.get('[data-testid="email"]')
  }

  get inputPassword() {
    return cy.get('[data-testid="senha"]')
  }

  get btnLogin() {
    return cy.get('[data-testid="entrar"]')
  }

  get linkRegister() {
    return cy.get('[data-testid="cadastrar"]')
  }

  get alertMessage() {
    return cy.get('.alert')
  }

  visit() {
    cy.visit('/login')
    return this
  }

  fillEmail(email) {
    this.inputEmail.clear().type(email)
    return this
  }

  fillPassword(password) {
    this.inputPassword.clear().type(password, { log: false })
    return this
  }

  submit() {
    this.btnLogin.click()
    return this
  }

  login(email, password) {
    this.fillEmail(email)
    this.fillPassword(password)
    this.submit()
    return this
  }

  goToRegister() {
    this.linkRegister.click()
    return this
  }

  validateAlertMessage(expectedMessage) {
    this.alertMessage.should('be.visible').and('contain.text', expectedMessage)
    return this
  }

  validateUrl(expectedPath) {
    cy.url().should('include', expectedPath)
    return this
  }
}

export default new LoginPage()
