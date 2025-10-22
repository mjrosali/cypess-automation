describe('Products Module', () => {
    beforeEach('Login', () => {
        cy.login();
    });

    it('TC-SD03 - Filter Products by Price', () => {
        //click filter
        cy.get('.product_sort_container').select('Price (high to low)');

        cy.get('.inventory_item_price').then(($item_price) => {
            const prices = [...$item_price].map(price => price.innerText.trim());
            for(let i=0; i < prices.length; i++) {
                let price = parseFloat(prices[i].replace('$', ''));
                for(let j=(i+1); j < prices.length; j++) {
                    let comparedPrice = parseFloat(prices[j].replace('$', ''));
                    cy.log(`Comparing price: ${price} >= ${comparedPrice}`);
                    expect(price >= comparedPrice).to.be.true;
                }
            }
        });
    });

    it('TC-SD04 - Add Item to Cart', () => {
        // click add to cart
        cy.contains('Add to cart').click();

        // check if badge updated to 1
        cy.get('.shopping_cart_badge').invoke('text').should('equal', '1');

    });
});