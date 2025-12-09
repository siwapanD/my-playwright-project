const { chromium } = require('playwright');
const { test, expect } = require('@playwright/test');
require('dotenv').config({ quiet: true });

test.describe('My Test Suite', () => {
  test('My Test Case', async ({}) => {
  const browser = await chromium.launch( { headless: false } );
  const page = await browser.newPage();
  
  await authenticate(page);

  await browser.close();

  });
});

async function authenticate(page) {
  await page.goto('https://bitheap.tech');
  await page.click('#menu-item-2330'); 
  await page.locator("[name='xoo-el-username']").fill(process.env.BITHEAP_USERNAME)
  await page.locator("[name='xoo-el-password']").fill(process.env.BITHEAP_PASSWORD)
  await page.locator('xpath=/html/body/div[8]/div[2]/div/div/div[2]/div/div/div[2]/div/form/button').click()
  const text = await page.locator('css=#menu-item-2333 > a').textContent()
  if(text != "Hello, Playwright") 
    console.error("The authentication was not successful!")
  await page.screenshot({ path: 'screenshot.png' });
}




