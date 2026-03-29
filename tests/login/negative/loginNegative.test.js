import loginPage from '../../../pages/loginPage';

fixture('Login Negative')
.page('https://www.saucedemo.com/');

test('Username kosong', async t => {
    await loginPage.login(t, '', 'secret_sauce');
    await t.expect(loginPage.error.exists).ok();
});

test('Password kosong', async t => {
    await loginPage.login(t, 'standard_user', '');
    await t.expect(loginPage.error.exists).ok();
});

test('Credential salah', async t => {
    await loginPage.login(t, 'wrong', 'wrong');
    await t.expect(loginPage.error.exists).ok();
});

test('Locked user', async t => {
    await loginPage.login(t, 'locked_out_user', 'secret_sauce');
    await t.expect(loginPage.error.exists).ok();
});