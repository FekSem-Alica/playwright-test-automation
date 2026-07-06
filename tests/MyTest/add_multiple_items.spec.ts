// Prinášam nástroje z Playwrightu - test a expect
import { test, expect } from '@playwright/test';
// Prinášam návod na prihlásenie
import { LoginPage } from '../pages/01/LoginPage';
// Prinášam návod na doručovacie údaje
import { ShippingPage } from '../pages/01/ShippingPage';
test('shopping with pages', async ({ page }) => {
  const login = new LoginPage(page);
  await page.goto('https://www.saucedemo.com/');
  await login.login('standard_user', 'secret_sauce');
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.locator('[data-test="inventory-sidebar-link"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  const shippingdetails = new ShippingPage(page);
  await shippingdetails.fillShippingDetails('Alica','Fekete','04001');
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
});