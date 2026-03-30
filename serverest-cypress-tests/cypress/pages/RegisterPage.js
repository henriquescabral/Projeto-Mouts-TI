/**
 * Page Object: Tela de Cadastro de Usuário
 * URL: /cadastrarusuarios
 */
class RegisterPage {

  get inputName() {
    return cy.get('[data-testid="nome"]')
  }

  get inputEmail() {
    return cy.get('[data-testid="email"]')
  }

  get inputPassword() {
    return cy.get('[data-testid="senha"]')
  }

  get checkboxAdmin() {
    return cy.get('[data-testid="checkbox"]')
  }

  get btnRegister() {
    return cy.get('[data-testid="cadastrar"]')
  }

  get alertMessage() {
    return cy.get('.alert')
  }

  visit() {
    cy.visit('/cadastrarusuarios')
    return this
  }

  fillName(name) {
    this.inputName.clear().type(name)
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

  toggleAdmin() {
    this.checkboxAdmin.click()
    return this
  }

  submit() {
    this.btnRegister.click()
    return this
  }

  registerUser({ nome, email, password, administrador }) {
    this.fillName(nome)
    this.fillEmail(email)
    this.fillPassword(password)
    if (administrador === 'true') this.toggleAdmin()
    this.submit()
    return this
  }

  validateAlertMessage(expectedMessage) {
    this.alertMessage.should('be.visible').and('contain.text', expectedMessage)
    return this
  }
}

export default new RegisterPage()
