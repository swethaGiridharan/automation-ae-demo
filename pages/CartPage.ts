import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

  // ─── XPaths ─────────────────────────────────────────────────────────────────
  private readonly xp = {
    // Cart table
    cartHeading:        `//h2[normalize-space()='Shopping Cart']`,
    cartEmpty:          `//b[normalize-space()='Cart is empty!']`,
    cartRows:           `//tbody/tr[@id]`,

    // Product row details (dynamic by row)
    productNameInCart:  (row: number) => `(//tbody/tr)[${row}]//td[@class='cart_description']//h4/a`,
    productPriceInCart: (row: number) => `(//tbody/tr)[${row}]//td[@class='cart_price']/p`,
    productQtyInCart:   (row: number) => `(//tbody/tr)[${row}]//td[@class='cart_quantity']//button`,
    productTotalInCart: (row: number) => `(//tbody/tr)[${row}]//td[@class='cart_total']//p`,
    deleteProductBtn:   (row: number) => `(//tbody/tr)[${row}]//td[@class='cart_delete']//a`,

    // Checkout
    proceedToCheckoutBtn: `//a[normalize-space()='Proceed To Checkout']`,

    // Login modal (if not logged in)
    registerLoginLink:  `//u[normalize-space()='Register / Login']`,

    // Order total
    totalAmount:        `//tr[@id='cart_info']//td[@class='cart_total']//p`,
  };

  constructor(page: Page) {
    super(page);
  }

  // ─── Actions ────────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.navigateTo('/view_cart');
    await this.screenshot('cart_page_loaded');
  }

  async isCartEmpty(): Promise<boolean> {
    return this.isVisibleByXPath(this.xp.cartEmpty);
  }

  async getProductNameAtRow(row: number): Promise<string> {
    return this.getTextByXPath(this.xp.productNameInCart(row));
  }

  async getProductPriceAtRow(row: number): Promise<string> {
    return this.getTextByXPath(this.xp.productPriceInCart(row));
  }

  async getProductQtyAtRow(row: number): Promise<string> {
    return this.getTextByXPath(this.xp.productQtyInCart(row));
  }

  async deleteProductAtRow(row: number): Promise<void> {
    await this.clickByXPath(this.xp.deleteProductBtn(row), `delete_product_row_${row}`);
    await this.page.waitForTimeout(1000);
    await this.screenshot(`after_delete_row_${row}`);
  }

  async proceedToCheckout(): Promise<void> {
    await this.clickByXPath(this.xp.proceedToCheckoutBtn, 'proceed_checkout');
    await this.screenshot('after_proceed_checkout');
  }

  async clickRegisterLogin(): Promise<void> {
    await this.clickByXPath(this.xp.registerLoginLink, 'register_login_link');
    await this.waitForUrlContains('/login');
  }

  async getCartRowCount(): Promise<number> {
    return this.page.locator(`xpath=${this.xp.cartRows}`).count();
  }
}
