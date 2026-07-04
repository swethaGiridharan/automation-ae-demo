import { Page, TestInfo } from '@playwright/test';
import * as fs from 'fs';

export class BasePage {
  readonly page: Page;
  private readonly testInfo?: TestInfo;

  constructor(page: Page, testInfo?: TestInfo) {
    this.page = page;
    this.testInfo = testInfo;
  }

  // ─── Core Actions with XPath ────────────────────────────────────────────────

  async clickByXPath(xpath: string, description?: string): Promise<void> {
    const locator = this.page.locator(`xpath=${xpath}`);
    await locator.waitFor({ state: 'visible', timeout: 15000 });
    await locator.click();
    if (description) await this.screenshot(`click_${description}`);
  }

  async fillByXPath(xpath: string, value: string, description?: string): Promise<void> {
    const locator = this.page.locator(`xpath=${xpath}`);
    await locator.waitFor({ state: 'visible', timeout: 15000 });
    await locator.clear();
    await locator.fill(value);
    if (description) await this.screenshot(`fill_${description}`);
  }

  async getTextByXPath(xpath: string): Promise<string> {
    const locator = this.page.locator(`xpath=${xpath}`);
    await locator.waitFor({ state: 'visible', timeout: 15000 });
    return (await locator.textContent()) ?? '';
  }

  async isVisibleByXPath(xpath: string): Promise<boolean> {
    try {
      const locator = this.page.locator(`xpath=${xpath}`);
      await locator.waitFor({ state: 'visible', timeout: 8000 });
      return true;
    } catch {
      return false;
    }
  }

  async waitForUrlContains(urlPart: string): Promise<void> {
    await this.page.waitForURL(`**${urlPart}**`, { timeout: 20000 });
  }

  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async screenshot(name: string): Promise<void> {
    fs.mkdirSync('screenshots', { recursive: true });
    const filePath = `screenshots/${name}_${Date.now()}.png`;

    await this.page.screenshot({
      path: filePath,
      fullPage: false,
    });

    if (this.testInfo) {
      await this.testInfo.attach(name, {
        path: filePath,
        contentType: 'image/png',
      });
    }
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }
}
