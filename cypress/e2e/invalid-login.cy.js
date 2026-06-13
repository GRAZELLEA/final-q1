describe  ('Login Functionality',()=>{
it('Invalid Login', () => {
    cy.visit('https://www.saucedemo.com/');

    cy.get('[data-test="username"]').type('wrong_user');
    cy.get('[data-test="password"]').type('wrong_password');

    cy.get('[data-test="login-button"]').click();
    
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'Epic sadface');
    });
  });