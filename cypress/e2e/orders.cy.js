import BurgerMenu from "../pages/BurgerMenu";
import CartPage from "../pages/CartPage";
import CheckoutCompletePage from "../pages/CheckoutCompletePage";
import CheckoutInformationPage from "../pages/CheckoutInformationPage";
import CheckoutOverviewPage from "../pages/CheckoutOverviewPage";
import ProductsPage from "../pages/ProductsPage";

describe('Realizar compras com sucesso', () => {
    beforeEach(() => {
        cy.visit(Cypress.env('url'));
        cy.loginSauceDemo();
        cy.get('body').should('contain', 'Products');
    });

    afterEach(() => {
        BurgerMenu.elements.burger_menu().click();
        BurgerMenu.elements.logout_sidebar().click();
        cy.get('body').should('contain', 'Accepted usernames are:');
    })
    
    it('Realizar compra de um produto', () => {
        ProductsPage.elements.backpackAddBtn().click();
        ProductsPage.elements.backpackRemoveBtn().should("be.visible");
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        CartPage.elements.checkoutBtn().click();
        cy.fixture("checkout_information").then(user => {
            CheckoutInformationPage.elements.firstNameInput().type(user.firstName)
            CheckoutInformationPage.elements.lastNameInput().type(user.lastName)
            CheckoutInformationPage.elements.postalCodeInput().type(user.postalCode)
        })
        CheckoutInformationPage.elements.continueBtn().click();
        cy.calcularValoresCarrinho();
        CheckoutOverviewPage.elements.finishBtn().click();
        cy.validarConfirmacaoCompra();
        CheckoutCompletePage.elements.backHomeBtn().click();       
    });

    it('Realizar compra de dois produtos', () => {
        cy.addProductsRandomly(2);
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        CartPage.elements.checkoutBtn().click();
        cy.fixture("checkout_information").then(user => {
            CheckoutInformationPage.elements.firstNameInput().type(user.firstName)
            CheckoutInformationPage.elements.lastNameInput().type(user.lastName)
            CheckoutInformationPage.elements.postalCodeInput().type(user.postalCode)
        })
        CheckoutInformationPage.elements.continueBtn().click();
        cy.calcularValoresCarrinho();
        CheckoutOverviewPage.elements.finishBtn().click();
        cy.validarConfirmacaoCompra();
        CheckoutCompletePage.elements.backHomeBtn().click();
    });
    
    it('Realizar compra de todos os produtos', () => {
        cy.addProductsRandomly(6);
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        CartPage.elements.checkoutBtn().click();
        cy.fixture("checkout_information").then(user => {
            CheckoutInformationPage.elements.firstNameInput().type(user.firstName)
            CheckoutInformationPage.elements.lastNameInput().type(user.lastName)
            CheckoutInformationPage.elements.postalCodeInput().type(user.postalCode)
        })
        CheckoutInformationPage.elements.continueBtn().click();
        cy.calcularValoresCarrinho();
        CheckoutOverviewPage.elements.finishBtn().click();
        cy.validarConfirmacaoCompra();
        CheckoutCompletePage.elements.backHomeBtn().click();
    });

    it('Fazer pedido, realizar logout, relogar e finalizar pedido (Validando que itens sigam no carrinho)', () => {
        ProductsPage.elements.redTshirtAddBtn().click();
        ProductsPage.elements.redTshirtRemoveBtn().should('be.visible');
        ProductsPage.elements.boltTshirtAddBtn().click();
        ProductsPage.elements.boltTshirtRemoveBtn().should('be.visible');
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        cy.get('body')
        .should('be.visible')
        .invoke('text')
        .should(
            'contain',
            'Bolt T-Shirt',
        );
        cy.get('body')
        .should('be.visible')
        .invoke('text')
        .should(
            'contain',
            'T-Shirt (Red)',
        );
        BurgerMenu.elements.burger_menu().click();
        BurgerMenu.elements.logout_sidebar().click();
        cy.get('body').should('contain', 'Accepted usernames are:');
        cy.loginSauceDemo();
        cy.get('body').should('contain', 'Products');
        ProductsPage.elements.redTshirtRemoveBtn().should('be.visible');
        ProductsPage.elements.boltTshirtRemoveBtn().should('be.visible');
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        CartPage.elements.checkoutBtn().click();
        cy.fixture("checkout_information").then(user => {
            CheckoutInformationPage.elements.firstNameInput().type(user.firstName)
            CheckoutInformationPage.elements.lastNameInput().type(user.lastName)
            CheckoutInformationPage.elements.postalCodeInput().type(user.postalCode)
        })
        CheckoutInformationPage.elements.continueBtn().click();
        cy.calcularValoresCarrinho();
        CheckoutOverviewPage.elements.finishBtn().click();
        cy.validarConfirmacaoCompra();
    });

    it('Selecionar item e Resetar App State', () => {
        ProductsPage.elements.backpackAddBtn().click();
        ProductsPage.elements.backpackRemoveBtn().should("be.visible");
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        cy.get('body')
        .should('be.visible')
        .invoke('text')
        .should(
            'contain',
            'Sauce Labs Backpack',
        );
        BurgerMenu.elements.burger_menu().click();
        BurgerMenu.elements.resetBtn().click();
        cy.reload();
        cy.url().should('include', 'cart.html');
        cy.get('.cart_item').should('not.exist');
    });

    it('Visualizar carrinho com um item selecionado, voltar pelo botão "All Itens", selecionar mais um item e finalizar pedido', () => {
        ProductsPage.elements.backpackAddBtn().click();
        ProductsPage.elements.backpackRemoveBtn().should("be.visible");
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        cy.get('body')
        .should('be.visible')
        .invoke('text')
        .should(
            'contain',
            'Sauce Labs Backpack',
        );
        BurgerMenu.elements.burger_menu().click();
        BurgerMenu.elements.inventory().click();
        ProductsPage.elements.bikeLightAddBtn().click();
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        cy.get('body')
        .should('be.visible')
        .invoke('text')
        .should(
            'contain',
            'Sauce Labs Bike Light',
        );
        CartPage.elements.checkoutBtn().click();
        cy.fixture("checkout_information").then(user => {
            CheckoutInformationPage.elements.firstNameInput().type(user.firstName)
            CheckoutInformationPage.elements.lastNameInput().type(user.lastName)
            CheckoutInformationPage.elements.postalCodeInput().type(user.postalCode)
        })
        CheckoutInformationPage.elements.continueBtn().click();
        cy.calcularValoresCarrinho();
        CheckoutOverviewPage.elements.finishBtn().click();
        cy.validarConfirmacaoCompra();
        CheckoutCompletePage.elements.backHomeBtn().click();
    });

    it('Entrar na página do item, selecionar ele pra compra e finalizar compra', () => {
        ProductsPage.elements.backpackLinkPage().click();
        cy.contains('button', 'Back to products').should('be.visible');
        cy.get('#add-to-cart').click();
        cy.get('#back-to-products').click();
        ProductsPage.elements.backpackRemoveBtn().should("be.visible");
        BurgerMenu.elements.cart_button().click();
        cy.contains('span', 'Your Cart').should('be.visible');
        CartPage.elements.checkoutBtn().click();
        cy.fixture("checkout_information").then(user => {
            CheckoutInformationPage.elements.firstNameInput().type(user.firstName)
            CheckoutInformationPage.elements.lastNameInput().type(user.lastName)
            CheckoutInformationPage.elements.postalCodeInput().type(user.postalCode)
        })
        CheckoutInformationPage.elements.continueBtn().click();
        cy.calcularValoresCarrinho();
        CheckoutOverviewPage.elements.finishBtn().click();
        cy.validarConfirmacaoCompra();
        CheckoutCompletePage.elements.backHomeBtn().click();
    })
});