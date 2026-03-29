import { Selector } from 'testcafe';

class CheckoutPage {
    constructor() {
        this.first = Selector('#first-name');
        this.last = Selector('#last-name');
        this.zip = Selector('#postal-code');
        this.continue = Selector('#continue');
        this.finish = Selector('#finish');
        this.success = Selector('.complete-header');
        this.error = Selector('[data-test="error"]');
    }

    async fillForm(t, f, l, z) {
        if (f !== undefined && f !== '') {
            await t.typeText(this.first, f, { replace: true });
        }

        if (l !== undefined && l !== '') {
            await t.typeText(this.last, l, { replace: true });
        }

        if (z !== undefined && z !== '') {
            await t.typeText(this.zip, z, { replace: true });
        }

        await t.click(this.continue);
    }
}

export default new CheckoutPage();