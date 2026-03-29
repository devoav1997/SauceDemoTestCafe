import { Selector } from 'testcafe';

class ProductsPage {
    constructor() {
        this.addBtn = Selector('.inventory_item button');
        this.cart = Selector('.shopping_cart_link');
        this.cartBadge = Selector('.shopping_cart_badge');
    }

    async addItem(t, index = 0) {
        const btn = this.addBtn.nth(index);
        await t.expect(btn.exists).ok();
        await t.click(btn);
    }

    async goCart(t) {
        await t.expect(this.cart.exists).ok();
        await t.click(this.cart);
    }
}

export default new ProductsPage();