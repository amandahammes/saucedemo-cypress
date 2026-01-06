class CartPage {
    elements={
        backpackRemoveBtn: () => cy.get('#remove-sauce-labs-backpack'),
        bikeLightRemoveBtn: () => cy.get('#remove-sauce-labs-bike-light'),
        boltTshirtRemoveBtn: () => cy.get('#remove-sauce-labs-bolt-t-shirt'),
        fleeceJacketRemoveBtn: () => cy.get('#remove-sauce-labs-fleece-jacket'),
        onesieRemoveBtn: () => cy.get('#remove-sauce-labs-onesie'),
        redTshirtRemoveBtn: () => cy.get('#remove-test.allthethings()-t-shirt-(red)'),
        checkoutBtn: () => cy.get('#checkout'),
        continueShoppingBtn: () => cy.get('#continue-shopping'),
        inventoryItemNameClass: () => cy.get('.inventory_item_name')
    }
}

export default new CartPage()