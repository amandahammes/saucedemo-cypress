import BurgerMenu from "../pages/BurgerMenu";
import CartPage from "../pages/CartPage";
import CheckoutInformationPage from "../pages/CheckoutInformationPage";
import ProductsPage from "../pages/ProductsPage";

describe('Realizar compras com sucesso', () => {
    beforeEach(() => {
        cy.visit(Cypress.env('url'));
        cy.loginSauceDemo();
        cy.get('body').should('contain', 'Products');
    });

    it('Realizar checkout sem Fist Name', () => {
        ProductsPage.elements.backpackAddBtn().click();
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        CartPage.elements.checkoutBtn().click();
        cy.contains('span', 'Checkout: Your Information').should('be.visible');
        cy.fixture("checkout_information").then(user => {
            CheckoutInformationPage.elements.lastNameInput().type(user.lastName);
            CheckoutInformationPage.elements.postalCodeInput().type(user.postalCode);
        });
        CheckoutInformationPage.elements.continueBtn().click();
        CheckoutInformationPage.elements.errorMessage()
            .should('be.visible')
            .invoke('text')
            .should(
            'contain',
            'Error: First Name is required',
        );
    });

    it('Realizar checkout sem Last Name', () => {
        ProductsPage.elements.backpackAddBtn().click();
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        CartPage.elements.checkoutBtn().click();
        cy.contains('span', 'Checkout: Your Information').should('be.visible');
        cy.fixture("checkout_information").then(user => {
            CheckoutInformationPage.elements.firstNameInput().type(user.firstName);
            CheckoutInformationPage.elements.postalCodeInput().type(user.postalCode);
        });
        CheckoutInformationPage.elements.continueBtn().click();
        CheckoutInformationPage.elements.errorMessage()
            .should('be.visible')
            .invoke('text')
            .should(
            'contain',
            'Error: Last Name is required',
        );
    });

    it('Realizar checkout sem Postal Code', () => {
        ProductsPage.elements.backpackAddBtn().click();
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        CartPage.elements.checkoutBtn().click();
        cy.contains('span', 'Checkout: Your Information').should('be.visible');
        cy.fixture("checkout_information").then(user => {
            CheckoutInformationPage.elements.firstNameInput().type(user.firstName);
            CheckoutInformationPage.elements.lastNameInput().type(user.lastName);
        });
        CheckoutInformationPage.elements.continueBtn().click();
        CheckoutInformationPage.elements.errorMessage()
            .should('be.visible')
            .invoke('text')
            .should(
            'contain',
            'Error: Postal Code is required',
        );
    });

    it('Realizar checkout sem itens no carrinho', () => {
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        CartPage.elements.checkoutBtn().click();
        cy.contains('span', 'Checkout: Your Information').should('be.visible');
        cy.fixture("checkout_information").then(user => {
            CheckoutInformationPage.elements.firstNameInput().type(user.firstName);
            CheckoutInformationPage.elements.lastNameInput().type(user.lastName);
            CheckoutInformationPage.elements.postalCodeInput().type(user.postalCode);
        });
        //cy.get('body').should('contain', 'There are no items in the cart.');
        
    });
})