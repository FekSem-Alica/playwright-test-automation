import { Page, Locator } from '@playwright/test';
export class ShippingPage {
    // Toto sú "zásoby" ktoré návod potrebuje
    readonly page: Page;
    readonly firstnameInput: Locator; // pole pre meno
    readonly lastnameInput: Locator; // pole pre priezvisko
    readonly postalcodeInput: Locator; // pole pre PSČ
    readonly continueButton: Locator;  // tlačidlo pokračovať
    
    // Keď sa návod vytvorí, nájdi tieto prvky na stránke
    constructor (page: Page) {
        this.page = page
        this.firstnameInput = page.locator('[data-test="firstName"]');
        this.lastnameInput = page.locator('[data-test="lastName"]');
        this.postalcodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
    }

    // Funkcia na vyplnenie doručovacích údajov
    async fillShippingDetails (firstname:string, lastname:string,postalcode:string) {
        await this.firstnameInput.fill(firstname); // vyplní meno
        await this.lastnameInput.fill(lastname); // vyplní priezvisko
        await this.postalcodeInput.fill(postalcode); // vyplní PSČ
        await this.continueButton.click(); // klikne pokračovať
    }
}