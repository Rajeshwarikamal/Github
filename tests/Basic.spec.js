import {test, expect} from '@playwright/test';

test('check box' ,{tag:"@sanity"}, async  ({page}) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await page.locator('//input[@id="checkBoxOption1"]').check();
    await page.locator('//input[@id="checkBoxOption2"]').uncheck();
    await page.locator('//input[@id="checkBoxOption3"]').check();

    await page.waitForTimeout(3000);
})
   
