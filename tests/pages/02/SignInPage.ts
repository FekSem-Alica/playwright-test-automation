import { Page, Locator } from '@playwright/test';
export class SignInPage {
  // toto su "zásoby" ktore navod potrebuje
    readonly page: Page;
    readonly usernameInput: Locator; //pole pre meno
    readonly emailAddressInput: Locator; //pole pre email
    readonly SignUpButton: Locator; //tlačidlo na prihlásenie

  // ked sa návod vytvorí, nájdi tieto prvky na stránke
    constructor(page: Page) {
      this.page = page
      this.usernameInput = page.locator('[data-qa="signup-name"]');
      this.emailAddressInput = page.locator('[data-qa="signup-email"]');
      this.SignUpButton = page.locator('[data-qa="signup-button"]');
    }

    //Funkcia prihlasenia - vyplniť meno, heslo a klikne na login
    async signup (meno: string, heslo: string) {
        await this.usernameInput.fill(meno); //vyplní meno
        await this.emailAddressInput.fill(heslo); //vyplní email
        await this.SignUpButton.click() // klikni na tlačidlo
    }
    }
