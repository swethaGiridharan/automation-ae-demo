import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {

  // ─── XPaths ─────────────────────────────────────────────────────────────────
  private readonly xp = {
    // Page heading
    allProductsHeading: `//h2[normalize-space()='All Products']`,

    // Search
    searchInput:        `//input[@id='search_product']`,
    searchBtn:          `//button[@id='submit_search']`,
    searchedHeading:    `//h2[normalize-space()='Searched Products']`,

    // Product listing
    productCards:       `//div[@class='features_items']//div[contains(@class,'product-image-wrapper')]`,
    productNames:       `//div[@class='features_items']//p[@class='product-name' or contains(@class,'productinfo')]//following-sibling::p | //div[contains(@class,'productinfo')]//p`,
    
    // Add to cart (hover overlay) - nth product by index
    addToCartBtnByIndex:(n: number) => `(//div[@class='features_items']//a[contains(@data-product-id,'${n}')])[1]`,
    addToCartByName:    (name: string) => `//p[normalize-space()='${name}']/following-sibling::a[contains(@class,'add-to-cart') or @data-product-id]`,
    viewProductByIndex: (n: number) => `(//a[@href='/product_details/${n}'])[1]`,

    // Cart modal after add
    modalContinue:      `//button[normalize-space()='Continue Shopping']`,
    modalViewCart:      `//a[normalize-space()='View Cart' and contains(@href,'view_cart')]`,
    modalAddedText:     `//div[@id='cartModal']//h4[contains(text(),'Added')]`,

    // Write review on product detail
    reviewName:         `//input[@id='name']`,
    reviewEmail:        `//input[@id='email']`,
    reviewText:         `//textarea[@id='review']`,
    reviewSubmit:       `//button[@id='button-review']`,
    reviewSuccess:      `//div[contains(@class,'alert-success')]//span[contains(text(),'review')]`,
  };

  constructor(page: Page) {
    super(page);
  }

  // ─── Actions ────────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.navigateTo('/products');
    await this.screenshot('products_page_loaded');
  }

  async searchProduct(keyword: string): Promise<void> {
    await this.fillByXPath(this.xp.searchInput, keyword, 'product_search_input');
    await this.clickByXPath(this.xp.searchBtn, 'product_search_btn');
    await this.screenshot(`search_results_${keyword}`);
  }

  async isSearchedHeadingVisible(): Promise<boolean> {
    return this.isVisibleByXPath(this.xp.searchedHeading);
  }

  async isAllProductsHeadingVisible(): Promise<boolean> {
    return this.isVisibleByXPath(this.xp.allProductsHeading);
  }

  async addProductToCartByIndex(productId: number): Promise<void> {
    // Hover then click Add to Cart
    const cardXpath = `(//div[contains(@class,'product-image-wrapper')])[${productId}]`;
    await this.page.locator(`xpath=${cardXpath}`).hover();
    await this.page.waitForTimeout(500);
    const addBtnXpath = `(//a[@data-product-id='${productId}' and contains(@class,'add-to-cart')])[1]`;
    await this.clickByXPath(addBtnXpath, `add_to_cart_product_${productId}`);
  }

  async continueShopping(): Promise<void> {
    await this.clickByXPath(this.xp.modalContinue, 'modal_continue');
  }

  async viewCartFromModal(): Promise<void> {
    await this.clickByXPath(this.xp.modalViewCart, 'modal_view_cart');
    await this.waitForUrlContains('/view_cart');
  }

  async viewProductDetails(productId: number): Promise<void> {
    await this.clickByXPath(this.xp.viewProductByIndex(productId), `view_product_${productId}`);
    await this.waitForUrlContains(`/product_details/${productId}`);
  }

  async isCartModalVisible(): Promise<boolean> {
    return this.isVisibleByXPath(this.xp.modalAddedText);
  }
}
