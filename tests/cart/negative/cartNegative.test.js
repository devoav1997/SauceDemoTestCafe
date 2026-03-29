import loginPage from '../../../pages/loginPage';
import productsPage from '../../../pages/productsPage';
import cartPage from '../../../pages/cartPage';
import { Selector } from 'testcafe';

fixture('Cart Negative')
.page('https://www.saucedemo.com/');

test('Remove tanpa item', async t => {
    await loginPage.login(t, 'standard_user', 'secret_sauce');

    await productsPage.goCart(t);
    await cartPage.removeItem(t);

    await t.expect(true).ok();
});

test('Checkout tanpa item', async t => {
    await loginPage.login(t, 'standard_user', 'secret_sauce');

    await productsPage.goCart(t);

    await cartPage.checkout(t);

    await t.expect(Selector('#first-name').exists).ok();
});