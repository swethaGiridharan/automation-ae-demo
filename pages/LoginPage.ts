import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  // ─── XPaths ─────────────────────────────────────────────────────────────────
  private readonly xp = {
    // Login form
    loginHeading:     `//h2[normalize-space()='Login to your account']`,
    loginEmail:       `//input[@data-qa='login-email']`,
    loginPassword:    `//input[@data-qa='login-password']`,
    loginBtn:         `//button[@data-qa='login-button']`,
    loginError:       `//p[contains(text(),'Your email or password is incorrect')]`,

    // Signup form
    signupHeading:    `//h2[normalize-space()='New User Signup!']`,
    signupName:       `//input[@data-qa='signup-name']`,
    signupEmail:      `//input[@data-qa='signup-email']`,
    signupBtn:        `//button[@data-qa='signup-button']`,
    signupError:      `//p[contains(text(),'Email Address already exist')]`,

    // Logged in indicator
    loggedInUser:     `//li//a[contains(text(),'Logged in as')]`,
    logoutBtn:        `//a[@href='/logout']`,
    deleteAccountBtn: `//a[@href='/delete_account']`,
  };

  constructor(page: Page) {
    super(page);
  }

  // ─── Actions ────────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.navigateTo('/login');
    await this.screenshot('login_page_loaded');
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillByXPath(this.xp.loginEmail, email, 'login_email');
    await this.fillByXPath(this.xp.loginPassword, password, 'login_password');
    await this.clickByXPath(this.xp.loginBtn, 'login_submit');
    await this.screenshot('after_login');
  }

  async signup(name: string, email: string): Promise<void> {
    await this.fillByXPath(this.xp.signupName, name, 'signup_name');
    await this.fillByXPath(this.xp.signupEmail, email, 'signup_email');
    await this.clickByXPath(this.xp.signupBtn, 'signup_submit');
    await this.screenshot('after_signup_click');
  }

  async isLoggedIn(): Promise<boolean> {
    return this.isVisibleByXPath(this.xp.loggedInUser);
  }

  async isLoginErrorVisible(): Promise<boolean> {
    return this.isVisibleByXPath(this.xp.loginError);
  }

  async isSignupEmailErrorVisible(): Promise<boolean> {
    return this.isVisibleByXPath(this.xp.signupError);
  }

  async logout(): Promise<void> {
    await this.clickByXPath(this.xp.logoutBtn, 'logout');
    await this.waitForUrlContains('/login');
  }

  async getLoggedInUsername(): Promise<string> {
    const text = await this.getTextByXPath(this.xp.loggedInUser);
    return text.replace('Logged in as', '').trim();
  }
}
