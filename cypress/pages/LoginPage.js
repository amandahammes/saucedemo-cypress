class LoginPage {
    elements = {
      usernameInput: () => cy.get('#user-name'),
      passwordInput: () => cy.get('#password'),
      loginButton: () => cy.get('#login-button'),
      errorMessage: () => cy.get('.error-message-container')
  }
}
export default new LoginPage()