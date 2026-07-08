import { Page, Locator, } from '@playwright/test';
export class AddressInformation {
  // toto su "zásoby" ktore navod potrebuje
    readonly page: Page;
    readonly FirstNameInput: Locator; //pole titul Mr
    readonly LastNameInput: Locator; //pole titul Mrs
    readonly CompanyInput: Locator; //pole pre meno
    readonly AddressInput: Locator; //pole pre email
    readonly Address2Input: Locator; //pole pre heslo
    readonly CountryInput: Locator //pole pre den narodenia
    readonly StateInput: Locator //pole pre mesiac narodenia
    readonly CityInput: Locator //pole pre rok narodenia
    readonly ZipcodeInput: Locator //pole pre newsletter
    readonly MobilNumberInput: Locator // pole pre special offers 

//toto je konstrukcia toho kde to najde 
    constructor(page: Page) {
      this.page = page
      this.FirstNameInput = page.locator('[id="first_name"]');
      this.LastNameInput = page.locator('[id="last_name"]');
      this.CompanyInput = page.locator('[id="company"]');
      this.AddressInput = page.locator('[id="address1"]');
      this.Address2Input = page.locator('[id="address2"]');
      this.CountryInput = page.locator('[id="country"]');
      this.StateInput = page.locator('[id="state"]');
      this.CityInput = page.locator('[id="city"]');
      this.ZipcodeInput = page.locator('[id="zipcode"]');
      this.MobilNumberInput = page.locator('[id="mobile_number"]');
    }
    //Funkcia prihlasenia - vyplniť meno, heslo a klikne na login
    async addressinformation (meno: string, heslo: string, address: string, country:string, state:string, City:string, Zipcode:string, mobilenumber:string, address2?: string, company?: string) {
        await this.FirstNameInput.fill(meno); //vyplní meno
        await this.LastNameInput.fill(heslo); //vyplní email
    if (company) {
        await this.CompanyInput.fill(company); // 
    }
        await this.AddressInput.fill(address);
    if (address2) {
        await this.Address2Input.fill(address2);
    }
        await this.CountryInput.selectOption(country);
        await this.StateInput.fill(state);
        await this.CityInput.fill(City);
        await this.ZipcodeInput.fill(Zipcode);
        await this.MobilNumberInput.fill(mobilenumber);
}
}
