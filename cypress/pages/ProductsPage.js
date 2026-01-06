class ProductsPage {
    elements = {
        backpackAddBtn: () => cy.get('#add-to-cart-sauce-labs-backpack'),
        backpackRemoveBtn: () => cy.get('#remove-sauce-labs-backpack'),
        backpackLinkPage: () => cy.get('#item_4_title_link'),
        bikeLightAddBtn: () => cy.get('#add-to-cart-sauce-labs-bike-light'),
        bikeLightRemoveBtn: () => cy.get('#remove-sauce-labs-bike-light'),
        boltTshirtAddBtn: () => cy.get('#add-to-cart-sauce-labs-bolt-t-shirt'),
        boltTshirtRemoveBtn: () => cy.get('#remove-sauce-labs-bolt-t-shirt'),
        fleeceJacketAddBtn: () => cy.get('#add-to-cart-sauce-labs-fleece-jacket'),
        fleeceJacketRemoveBtn: () => cy.get('#remove-sauce-labs-fleece-jacket'),
        onesieAddBtn: () => cy.get('#add-to-cart-sauce-labs-onesie'),
        onesieRemoveBtn: () => cy.get('#remove-sauce-labs-onesie'),
        redTshirtAddBtn: () => cy.get('[id="add-to-cart-test.allthethings()-t-shirt-(red)"]'),
        redTshirtRemoveBtn: () => cy.get('[id="remove-test.allthethings()-t-shirt-(red)"]'),
        addCartBtnClass: () => cy.get('.btn_inventory'),
    }
}
export default new ProductsPage()