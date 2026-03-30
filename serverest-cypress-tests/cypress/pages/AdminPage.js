class AdminPage {
  // Elementos
  get btnRegisterProduct() {
    return cy.get('[data-testid="cadastrarProdutos"]')
  }

  get inputProductName() {
    return cy.get('[data-testid="nome"]')
  }

  get inputProductPrice() {
    return cy.get('[data-testid="preco"]')
  }

  get inputProductDescription() {
    return cy.get('[data-testid="descricao"]')
  }

  get inputProductQuantity() {
    return cy.get('[data-testid="quantity"]')
  }

  get btnSaveProduct() {
    return cy.get('[data-testid="cadastarProdutos"]')
  }

  get productsList() {
    return cy.get('[data-testid="listaProdutos"]')
  }

  get btnLogout() {
    return cy.get('[data-testid="logout"]')
  }

  get headingWelcome() {
    return cy.get('h1')
  }

  // Ações
  clickRegisterProduct() {
    this.btnRegisterProduct.click()
    return this
  }

  fillProductForm({ nome, preco, descricao, quantidade }) {
    this.inputProductName.clear().type(nome)
    this.inputProductPrice.clear().type(preco.toString())
    this.inputProductDescription.clear().type(descricao)
    this.inputProductQuantity.clear().type(quantidade.toString())
    return this
  }

  saveProduct() {
    this.btnSaveProduct.click()
    return this
  }

  registerProduct(product) {
    this.clickRegisterProduct()
    this.fillProductForm(product)
    this.saveProduct()
    return this
  }

  logout() {
    this.btnLogout.click()
    return this
  }

  // Validações
  validateOnAdminPage() {
    cy.url().should('include', '/admin')
    this.headingWelcome.should('be.visible')
    return this
  }

  validateProductInList(productName) {
    this.productsList.should('contain.text', productName)
    return this
  }

  validateWelcomeMessage(userName) {
    this.headingWelcome.should('contain.text', userName)
    return this
  }
}

export default new AdminPage()
