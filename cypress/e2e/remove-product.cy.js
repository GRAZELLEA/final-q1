describe('Remove Product from Cart', () => {
    it('Remove item successfully', () => {

        cy.visit('https://www.saucedemo.com/');

        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        cy.get('.shopping_cart_link').click();

        cy.get('[data-test="remove-sauce-labs-backpack"]').click();

        cy.get('.cart_item').should('not.exist');
        cy.get('.shopping_cart_badge').should('not.exist');
    });
});