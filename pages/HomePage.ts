import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

  // ─── XPaths ─────────────────────────────────────────────────────────────────
  private readonly xp = {
    // Nav links
    navProducts:      `//a[@href='/products']`,
    navCart:          `//a[@href='/view_cart']`,
    navLogin:         `//a[@href='/login']`,

    // Search bar on homepage
    searchInput:      `//input[@id='search_product']`,
    searchBtn:        `//button[@id='submit_search']`,

    // Subscription
    subscribeEmail:   `//input[@id='susbscribe_email']`,
    subscribeBtn:     `//button[@id='subscribe']`,
    subscribeSuccess: `//div[contains(@class,'alert-success')]`,

    // Logo
    logo:             `//div[@id='header']//img[@alt='Website for automation practice']`,

    // Category: Women
    categoryWomen:    `//a[@href='#Women']`,
    categoryWomenDress: `//a[@href='/category_products/1']`,
    categoryWomenTops:  `//a[@href='/category_products/2']`,

    // Category: Men
    categoryMen:      `//a[@href='#Men']`,
    categoryMenTshirts:`//a[@href='/category_products/3']`,
    categoryMenJeans:  `//a[@href='/category_products/6']`,

    // Brand links
    brandPolo:        `//a[contains(@href,'/brand_products/Polo')]`,
    brandHM:          `//a[contains(@href,'/brand_products/H')]`,
  };

  constructor(page: Page) {
    super(page);
  }

  // ─── Actions ────────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.navigateTo('/');
    await this.screenshot('homepage_loaded');
  }

  async goToProducts(): Promise<void> {
    await this.clickByXPath(this.xp.navProducts, 'nav_products');
    await this.waitForUrlContains('/products');
  }

  async goToCart(): Promise<void> {
    await this.clickByXPath(this.xp.navCart, 'nav_cart');
    await this.waitForUrlContains('/view_cart');
  }

  async goToLogin(): Promise<void> {
    await this.clickByXPath(this.xp.navLogin, 'nav_login');
    await this.waitForUrlContains('/login');
  }

  async searchProduct(keyword: string): Promise<void> {
    await this.goToProducts();
    await this.fillByXPath(this.xp.searchInput, keyword, 'search_input');
    await this.clickByXPath(this.xp.searchBtn, 'search_submit');
    await this.screenshot('search_results');
  }

  async subscribeWithEmail(email: string): Promise<void> {
    await this.fillByXPath(this.xp.subscribeEmail, email, 'subscribe_email');
    await this.clickByXPath(this.xp.subscribeBtn, 'subscribe_btn');
    await this.screenshot('subscribe_done');
  }

  async isSubscribeSuccessVisible(): Promise<boolean> {
    return this.isVisibleByXPath(this.xp.subscribeSuccess);
  }

  async navigateToCategory(category: 'Women-Dress' | 'Women-Tops' | 'Men-Tshirts' | 'Men-Jeans'): Promise<void> {
    switch (category) {
      case 'Women-Dress':
        await this.clickByXPath(this.xp.categoryWomen);
        await this.clickByXPath(this.xp.categoryWomenDress, 'category_women_dress');
        break;
      case 'Women-Tops':
        await this.clickByXPath(this.xp.categoryWomen);
        await this.clickByXPath(this.xp.categoryWomenTops, 'category_women_tops');
        break;
      case 'Men-Tshirts':
        await this.clickByXPath(this.xp.categoryMen);
        await this.clickByXPath(this.xp.categoryMenTshirts, 'category_men_tshirts');
        break;
      case 'Men-Jeans':
        await this.clickByXPath(this.xp.categoryMen);
        await this.clickByXPath(this.xp.categoryMenJeans, 'category_men_jeans');
        break;
    }
  }
}
