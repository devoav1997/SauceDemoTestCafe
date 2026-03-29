import loginPage from '../../../pages/loginPage';

fixture('Login Positive')
.page('https://www.saucedemo.com/');

test('Login valid', async t => {
    await loginPage.login(t, 'standard_user', 'secret_sauce');

    await t.expect(loginPage.title.innerText).eql('Products');
});