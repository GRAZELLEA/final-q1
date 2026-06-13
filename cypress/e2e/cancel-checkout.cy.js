describe('Cancel Checkout', () => {
    it('Cancel checkout and return to cart', () => {

        cy.visit('https://www.saucedemo.com/');

        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        cy.get('.shopping_cart_link').click();

        cy.get('[data-test="checkout"]').click();

        cy.get('[data-test="cancel"]').click();

        cy.url().should('include', '/cart.html');
        cy.get('.cart_item').should('exist');
    });
});