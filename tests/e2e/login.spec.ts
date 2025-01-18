import { test, expect } from '@playwright/test';
import { describe } from 'node:test';
describe ('log in test', ()=>{

test('this test check log in', async ({ page }) => {
  await page.goto('https://test.learnlab.net/en/');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByPlaceholder('Enter your username').click();
  await page.getByPlaceholder('Enter your username').press('CapsLock');
  await page.getByPlaceholder('Enter your username').fill('T');
  await page.getByPlaceholder('Enter your username').press('CapsLock');
  await page.getByPlaceholder('Enter your username').fill('teoa12345@hotmail.com');
  await page.getByPlaceholder('Enter your password').click();
  await page.getByPlaceholder('Enter your password').press('CapsLock');
  await page.getByPlaceholder('Enter your password').fill('T');
  await page.getByPlaceholder('Enter your password').press('CapsLock');
  await page.getByPlaceholder('Enter your password').fill('Tea123.');
  await page.getByPlaceholder('Enter your password').press('Enter');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
});

});