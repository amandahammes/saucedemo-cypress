import LoginPage from "../pages/LoginPage";

describe('Cenarios falha login', () => {
    beforeEach(() => {
        cy.visit(Cypress.env('url'));
    });

    it('Login com usuário bloqueado', () => {
        cy.fixture("locked_user").then(user => {
            LoginPage.elements.usernameInput().type(user.user)
            LoginPage.elements.passwordInput().type(user.password)
        }); 
        LoginPage.elements.loginButton().click();
        LoginPage.elements.errorMessage()
            .should('be.visible')
            .invoke('text')
            .should(
            'contain',
            'Epic sadface: Sorry, this user has been locked out.',
        );
    });
    it('Login com usuario valido e sem senha', () => {
        cy.fixture("user_default").then(user => {
            LoginPage.elements.usernameInput().type(user.user)
        }); 
        LoginPage.elements.loginButton().click();
        LoginPage.elements.errorMessage()
            .should('be.visible')
            .invoke('text')
            .should(
            'contain',
            'Epic sadface: Password is required',
        );
    });
    it('Login com usuario invalido', () => {
        cy.fixture("wrong_user").then(user => {
            LoginPage.elements.usernameInput().type(user.user)
            LoginPage.elements.passwordInput().type(user.password)
        }); 
        LoginPage.elements.loginButton().click();
        LoginPage.elements.errorMessage()
            .should('be.visible')
            .invoke('text')
            .should(
            'contain',
            'Epic sadface: Username and password do not match any user in this service',
        );
    });
    it('Login com senha invalida', () => {
        cy.fixture("wrong_password").then(user => {
            LoginPage.elements.usernameInput().type(user.user)
            LoginPage.elements.passwordInput().type(user.password)
        }); 
        LoginPage.elements.loginButton().click();
        LoginPage.elements.errorMessage()
            .should('be.visible')
            .invoke('text')
            .should(
            'contain',
            'Epic sadface: Username and password do not match any user in this service',
        );
    });
});