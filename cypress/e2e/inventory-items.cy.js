describe('Inventory Items', () => {
    it('Products are displayed', () => {
        cy.visit('https://www.saucedemo.com/');

        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        cy.get('.inventory_item').should('have.length.greaterThan', 0);

        cy.get('.inventory_item_name').should('exist');
        cy.get('.inventory_item_price').should('exist');
        cy.get('.inventory_item_img').should('exist');
        cy.contains('Add to cart').should('exist');
    });
});