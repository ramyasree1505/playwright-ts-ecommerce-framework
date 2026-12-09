import { test, expect } from '../../../fixtures/basefixture';
import { CartPage } from '../../../src/pages/CartPage';
import { HomePage } from '../../../src/pages/Homepage';
import { products } from '../../../src/testData/data_driven/productsInHomePage';

for (const productName of products) {

    test(`Verify user can add items to the cart ${productName}`, async ({ loginPage }) => {
        
        const homePage = new HomePage(loginPage.page);
        const cartPage = new CartPage(loginPage.page);

        await homePage.verifyHomePageHeader();
        const numberOfProducts = await homePage.getNumberOfProductsAvailable();
        expect(numberOfProducts, `Expected at least one product available, but found ${numberOfProducts}`).toBeGreaterThan(0);

        // Add product to cart and verify the toast message.
        await homePage.addToCartByProductName(productName);
        await homePage.verifyToastMessage();

        // Navigate to Cart Page and verify the product is added
        await homePage.navigateToCartPage();
        await cartPage.verifyCartPage();
        await cartPage.verifyMyCartProducts(productName);

    });
}