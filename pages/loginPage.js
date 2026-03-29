import { Selector } from 'testcafe';

class LoginPage {
    constructor() {
        this.username = Selector('#user-name');
        this.password = Selector('#password');
        this.loginBtn = Selector('#login-button');
        this.error = Selector('[data-test="error"]');
        this.title = Selector('.title');
    }

    async login(t, user, pass) {

        if (user) {
            await t.typeText(this.username, user, { replace: true });
        }

        if (pass) {
            await t.typeText(this.password, pass, { replace: true });
        }

        await t.click(this.loginBtn);
    }
}

export default new LoginPage();