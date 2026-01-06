import ProductsPage from "../../pages/ProductsPage";

Cypress.Commands.add('addBackpack', () => {
    ProductsPage.elements.backpackAddBtn().click();
});

Cypress.Commands.add('addBikeLight', () => {
    ProductsPage.elements.bikeLightAddBtn().click();
});

Cypress.Commands.add('addBoltTshirt', () => {
    ProductsPage.elements.boltTshirtAddBtn().click();
});

Cypress.Commands.add('addFleeceJacket', () => {
    ProductsPage.elements.fleeceJacketAddBtn().click();
});

Cypress.Commands.add('addOnesie', () => {
    ProductsPage.elements.onesieAddBtn().click();
});

Cypress.Commands.add('addRedTshirt', () => {
    ProductsPage.elements.redTshirtAddBtn().click();
});

Cypress.Commands.add('removeBackpack', () => {
    ProductsPage.elements.backpackRemoveBtn().click();
});

Cypress.Commands.add('removeBikeLight', () => {
    ProductsPage.elements.bikeLightRemoveBtn().click();
});

Cypress.Commands.add('removeBoltTshirt', () => {
    ProductsPage.elements.boltTshirtRemoveBtn().click();
});

Cypress.Commands.add('removeFleeceJacket', () => {
    ProductsPage.elements.fleeceJacketRemoveBtn().click();
});

Cypress.Commands.add('removeOnesie', () => {
    ProductsPage.elements.onesieRemoveBtn().click();
});

Cypress.Commands.add('removeRedTshirt', () => {
    ProductsPage.elements.redTshirtRemoveBtn().click();
});

Cypress.Commands.add('addProductsRandomly', (count) => {
    const addCartBtnClass = '.btn_inventory';
    cy.get(addCartBtnClass)
        .then(($botoes) => {
            const randomBtn = Cypress._.sampleSize($botoes.toArray(), count);
            cy.wrap(randomBtn).each(($botao) => {
                cy.wrap($botao).click();
            });
    });
})