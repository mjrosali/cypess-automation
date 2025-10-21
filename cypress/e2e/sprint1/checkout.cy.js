describe('Checkout Module', () => {
    beforeEach(() => {
        // Login
        cy.visit('https://www.saucedemo.com/');
        cy.get('#user-name').type('standard_user');
        cy.get('#password').type('secret_sauce');
        cy.get('#login-button').click();

        // Add item to Cart
        cy.contains('Add to cart').click();

        // Go to Cart page
        cy.get('.shopping_cart_link').click();
    });

    it('TC-SD06 - Start Checkout', () => {
        // Click Checkout
        cy.contains('Checkout').click();

        // URL should contain /checkout-step-one.html
        cy.url('/checkout-step-one.html').should('contain', '/checkout-step-one.html');

        // enter firstname
        cy.get('#first-name').type('FirstTest');

        // enter lastname
        cy.get('#last-name').type('LastTest');

        // enter zip
        cy.get('#postal-code').type('5601');

        cy.contains('Continue').click();

        // URL should contain /checkout-step-one.html
        cy.url('/checkout-step-one.html').should('contain', '/checkout-step-two.html');

        // check if checkout: overview is visible
        cy.contains('Checkout: Overview').should('be.visible');
    });
});