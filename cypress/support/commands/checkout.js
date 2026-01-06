import CheckoutOverviewPage from "../../pages/CheckoutOverviewPage";

Cypress.Commands.add('calcularValoresCarrinho', () => {
    CheckoutOverviewPage.elements.summarySubTotalLabel()
        .invoke('text')
        .then((text) => {
            let subTotalValue = 0;
            let taxTotalValue = 0;
            let totalSoma = 0;
            let total = 0;
            subTotalValue = Number(text.replace(/[^0-9.]/g, ""));
            CheckoutOverviewPage.elements.summaryTaxLabel()
            .invoke('text')
            .then((text) => {
                taxTotalValue = Number(text.replace(/[^0-9.]/g, ""));
                CheckoutOverviewPage.elements.summaryTotalLabel()
                .invoke('text')
                .then((text) => {
                    totalSoma = parseFloat(subTotalValue) + parseFloat(taxTotalValue);
                    total = Number(text.replace(/[^0-9.]/g, ""));
                    let totalFloat = parseFloat(total);
                     expect(totalFloat).to.be.closeTo(totalSoma, 0.01);
                });
            });
        });
});

Cypress.Commands.add('validarConfirmacaoCompra', () => {
    cy.get('body').should('contain', 'Your order has been dispatched, and will arrive just as fast as the pony can get there!');
});