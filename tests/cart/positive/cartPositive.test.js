import loginPage from '../../../pages/loginPage';
import productsPage from '../../../pages/productsPage';

fixture('Cart Positive')
.page('https://www.saucedemo.com/');

test('Add item ke cart', async t => {
    await loginPage.login(t, 'standard_user', 'secret_sauce');

    await productsPage.addItem(t);

    await t.expect(productsPage.cartBadge.exists).ok();
    await t.expect(productsPage.cartBadge.innerText).eql('1');
});