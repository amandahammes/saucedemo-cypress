class BurgerMenu {
    elements = {
      burger_menu: () => cy.get('#react-burger-menu-btn'),
      logout_sidebar: () => cy.get('#logout_sidebar_link'),
      cart_button: () => cy.get('.shopping_cart_link'),
      resetBtn: () => cy.get('#reset_sidebar_link'),
      inventory: () => cy.get('#inventory_sidebar_link')  
  }
}
export default new BurgerMenu()