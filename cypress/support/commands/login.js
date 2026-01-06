import LoginPage from "../../pages/LoginPage";

Cypress.Commands.add('loginSauceDemo', () => {
    cy.fixture("user_default").then(user => {
        LoginPage.elements.usernameInput().type(user.user)
        LoginPage.elements.passwordInput().type(user.password)
    }); 
    LoginPage.elements.loginButton().click();
});