describe('Sort Products', () => {
    it('Sort Name Z to A', () => {

        cy.visit('https://www.saucedemo.com/');

        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        cy.get('[data-test="product-sort-container"]')
            .select('za');

        cy.get('.inventory_item_name')
            .first()
            .should('contain', 'Test.allTheThings() T-Shirt');
    });

    it('Sort Price Low to High', () => {

        cy.visit('https://www.saucedemo.com/');

        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        cy.get('[data-test="product-sort-container"]')
            .select('lohi');

        cy.get('.inventory_item_price')
            .first()
            .should('contain', '$7.99');
    });
});