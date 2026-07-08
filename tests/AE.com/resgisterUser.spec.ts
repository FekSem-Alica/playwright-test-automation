import {test, expect} from '@playwright/test';
import { SignInPage } from '../pages/02/SignInPage';
import { AccountInformation } from '../pages/02/AccountInformation';
import { AddressInformation } from '../pages/02/addressinformation';
test('RegisterUser',async ({page}) =>{
    await page.goto('https://automationexercise.com/');
    await expect(page.locator ('#slider')).toBeVisible();
    await page.locator('[href="/login"]').click();
    await expect(page.locator ('.signup-form h2')).toHaveText('New User Signup!');
    const signin = new SignInPage(page);
    await signin.signup ('Alica', 'alicas24@gmail.com');
    await expect(page.locator ('h2.title.text-center').first()).toHaveText('Enter Account Information');
    const accountinformation = new AccountInformation (page);
    await accountinformation.accountinformation(
    'Mr',              // title
    'Alica',           // meno
    'alicas24@gmail.com', // email
    'Heslo123',        // heslo
    '17',              // day
    '1',               // month
    '1990',            // year
    'true',            // news
    'true'             // offers
);
});