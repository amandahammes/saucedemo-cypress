class CheckoutInformationPage {
    elements = {
        firstNameInput: () => cy.get('#first-name'),
        lastNameInput: () => cy.get('#last-name'),
        postalCodeInput: () => cy.get('#postal-code'),
        cancelBtn: () => cy.get('#cancel'),
        continueBtn: () => cy.get('#continue'),
        errorMessage: () => cy.get('.error-message-container')
    }
}
export default new CheckoutInformationPage()