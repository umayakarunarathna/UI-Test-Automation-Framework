const { test, expect } = require('@playwright/test');

test('Verify successful login', async ({ page }) => {
    // 1. Navigate to target website
    await page.goto('https://the-internet.herokuapp.com/login');

    // 2. Fill in login credentials
    await page.locator('#username').fill('tomsmith');
    await page.locator('#password').fill('SuperSecretPassword!');

    // 3. Click login button
    await page.locator('button[type="submit"]').click();

    // 4. Assert success message visibility
    const flashMessage = page.locator('#flash');
    await expect(flashMessage).toContainText('You logged into a secure area!');
});