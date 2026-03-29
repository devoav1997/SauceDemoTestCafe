import loginPage from '../../../pages/loginPage';
import productsPage from '../../../pages/productsPage';
import cartPage from '../../../pages/cartPage';
import checkoutPage from '../../../pages/checkoutPage';
import { Selector } from 'testcafe';

fixture('Checkout Negative')
.page('https://www.saucedemo.com/');

async function goToCheckout(t) {
    await loginPage.login(t, 'standard_user', 'secret_sauce');
    await productsPage.addItem(t);
    await productsPage.goCart(t);
    await cartPage.checkout(t);
}

test('Missing all fields', async t => {
    await goToCheckout(t);

    await t.click('#continue');

    await t.expect(checkoutPage.error.innerText)
        .contains('First Name is required');
});

test('Missing first name', async t => {
    await goToCheckout(t);

    await checkoutPage.fillForm(t, '', 'Doe', '12345');

    await t.expect(checkoutPage.error.innerText)
        .contains('First Name is required');
});

test('Missing last name', async t => {
    await goToCheckout(t);

    await checkoutPage.fillForm(t, 'John', '', '12345');

    await t.expect(checkoutPage.error.innerText)
        .contains('Last Name is required');
});


test('Missing postal code', async t => {
    await goToCheckout(t);

    await checkoutPage.fillForm(t, 'John', 'Doe', '');

    await t.expect(checkoutPage.error.innerText)
        .contains('Postal Code is required');
});


test('Zip invalid (tetap lolos)', async t => {
    await goToCheckout(t);

    await checkoutPage.fillForm(t, 'A', 'B', 'abc');

    await t.expect(Selector('#finish').exists).ok();
});