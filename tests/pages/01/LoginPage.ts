import { Page, Locator } from '@playwright/test';
export class LoginPage {
  // toto su "zásoby" ktore navod potrebuje
    readonly page: Page;
    readonly usernameInput: Locator; //pole pre meno
    readonly passwordInput: Locator; //pole pre heslo
    readonly loginButton: Locator; //tlačidlo na prihlásenie

  // ked sa návod vytvorí, nájdi tieto prvky na stránke
    constructor(page: Page) {
      this.page = page
      this.usernameInput = page.locator('[data-test="username"]');
      this.passwordInput = page.locator('[data-test="password"]');
      this.loginButton = page.locator('[data-test="login-button"]');
    }

    //Funkcia prihlasenia - vyplniť meno, heslo a klikne na login
    async login (meno: string, heslo: string) {
        await this.usernameInput.fill(meno); //vyplní meno
        await this.passwordInput.fill(heslo); //vyplní heslo
        await this.loginButton.click() // klikni na tlačidlo
    }
    }
