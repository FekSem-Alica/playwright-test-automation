import { Page, Locator, expect } from '@playwright/test';
export class AccountInformation {
  // toto su "zásoby" ktore navod potrebuje
    readonly page: Page;
    readonly TitleMrInput: Locator; //pole titul Mr
    readonly TitleMrsInput: Locator; //pole titul Mrs
    readonly nameInput: Locator; //pole pre meno
    readonly emailAddressInput: Locator; //pole pre email
    readonly passwordInput: Locator; //pole pre heslo
    readonly dateofbirthDayInput: Locator //pole pre den narodenia
    readonly dateofbirthMonthInput: Locator //pole pre mesiac narodenia
    readonly dateofbirthYearInput: Locator //pole pre rok narodenia
    readonly checkforNewsletterInput: Locator //pole pre newsletter
    readonly checkforspecialoffersInput: Locator // pole pre special offers 


  // ked sa návod vytvorí, nájdi tieto prvky na stránke
    constructor(page: Page) {
      this.page = page
      this.TitleMrInput = page.locator('[id="id_gender1"]');
      this.TitleMrsInput = page.locator('[id="id_gender2"]');
      this.nameInput = page.locator('[data-qa="name"]');
      this.emailAddressInput = page.locator('[data-qa="email"]');
      this.passwordInput = page.locator('[data-qa="password"]');
      this.dateofbirthDayInput = page.locator('[data-qa="days"]');
      this.dateofbirthMonthInput = page.locator('[data-qa="months"]');
      this.dateofbirthYearInput = page.locator('[data-qa="years"]');
      this.checkforNewsletterInput = page.locator('[id="newsletter"]');
      this.checkforspecialoffersInput = page.locator('[id="optin"]');
    }

    //Funkcia prihlasenia - vyplniť meno, heslo a klikne na login
    async accountinformation (title: string, meno: string, email: string, heslo: string, day?: string, month?: string, year?: string, news?: string, offers?: string) {
        if (title === 'Mr') {
            await this.TitleMrInput.click();
        } else {
            await this.TitleMrsInput.click();
        }
        await expect(this.nameInput).toHaveValue(meno);
        await expect(this.emailAddressInput).toHaveValue(email); //vyplní meno
        await this.passwordInput.fill(heslo);
        if (day) {
            await this.dateofbirthDayInput.selectOption(day);
        }
        if (month) {
            await this.dateofbirthMonthInput.selectOption(month);
        }
        if (year) {
            await this.dateofbirthYearInput.selectOption(year);
        }
        if (news === 'true'){
            await this.checkforNewsletterInput.click();
        }
        if (offers === 'true'){
            await this.checkforspecialoffersInput.click();
        } 
        }   
    }
