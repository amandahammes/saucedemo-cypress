class CheckoutCompletePage {
    elements = {
        finishOrder: () => cy.get('.checkout_complete_container'),
        backHomeBtn: () => cy.get('#back-to-products')
    }
}
export default new CheckoutCompletePage()