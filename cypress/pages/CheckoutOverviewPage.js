class CheckoutOverviewPage {
    elements = {
        inventoryPriceClass: () => cy.get('.inventory_item_price'),
        inventoryItemClass: () => cy.get('.inventory_item_name'),
        summaryTotalLabel: () => cy.get('.summary_total_label'),
        summarySubTotalLabel: () => cy.get('.summary_subtotal_label'),
        summaryTaxLabel: () => cy.get('.summary_tax_label'),
        finishBtn: () => cy.get('#finish'),
        cancelBtn: () => cy.get('#cancel')
    }
}
export default new CheckoutOverviewPage()