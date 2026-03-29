import { Selector } from 'testcafe';

class CartPage {
    constructor() {
        this.checkoutBtn = Selector('#checkout');
        this.removeBtn = Selector('.cart_button');
    }

    async checkout(t) {
        await t.expect(this.checkoutBtn.exists).ok();
        await t.click(this.checkoutBtn);
    }

    async removeItem(t) {
        if (await this.removeBtn.exists) {
            await t.click(this.removeBtn);
        }
    }
}

export default new CartPage();