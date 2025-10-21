describe('Cart Module', () => {
    beforeEach('Login', () => {
        // Login
        cy.visit('https://www.saucedemo.com/');
        cy.get('#user-name').type('standard_user');
        cy.get('#password').type('secret_sauce');
        cy.get('#login-button').click();

        // Add Item to Cart
        cy.contains('Add to cart').click();

        // Go to Cart
        cy.get('.shopping_cart_link').click();

    });

    it('TC-SD05 - Remove Item from Cart', () => {
        // click remove
        cy.contains('Remove').click();

        // check if badge updated to 1
        cy.get('.shopping_cart_badge').should('not.exist');
    })
});