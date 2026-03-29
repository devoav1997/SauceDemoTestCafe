import loginPage from '../../../pages/loginPage';
import productsPage from '../../../pages/productsPage';
import cartPage from '../../../pages/cartPage';
import checkoutPage from '../../../pages/checkoutPage';

fixture('Checkout Positive')
.page('https://www.saucedemo.com/');

test('Checkout sukses', async t => {
    await loginPage.login(t, 'standard_user', 'secret_sauce');

    await productsPage.addItem(t);
    await productsPage.goCart(t);
    await cartPage.checkout(t);

    await checkoutPage.fillForm(t, 'John', 'Doe', '12345');

    await t.click('#finish');

    await t.expect(checkoutPage.success.exists).ok();
});