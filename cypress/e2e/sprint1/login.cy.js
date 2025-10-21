describe('Login Module', () => {
    beforeEach('Go to url', () => {
        cy.visit('https://www.saucedemo.com/');
    });

    it('TC-SD01 - Login – Valid User', () => {
        // username
        cy.get('#user-name').type('standard_user');
        // password
        cy.get('#password').type('secret_sauce');
        // login button
        cy.get('#login-button').click();

        cy.contains('Products').should('be.visible');

        cy.url().should('contain','/inventory.html');
    });

    it('TC-SD02 - Login – Invalid User', () => {
        // username
        cy.get('#user-name').type('wrong_user');
        // password
        cy.get('#password').type('secret_sauce');
        // login button
        cy.get('#login-button').click();

        cy.contains('Username and password do not match any user in this service').should('be.visible');
    });
});