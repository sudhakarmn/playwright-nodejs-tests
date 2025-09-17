const {test, expect} = require('@playwright/test')

test('browser Playwright test', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://google.com")
})


test('page playwright test', async ({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    //const title = await page.title()
    //await expect(page).toHaveTitle('Google')
    await page.locator('//input[@id="username"]').fill('student')
    await page.locator('//input[@id="password"]').fill('Password123')
    await page.locator('button#submit').click()
    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')
    await expect(page.locator('//h1[@class="post-title"]')).toHaveText('Logged In Successfully')
    await expect(page.locator("//a[@class='wp-block-button__link has-text-color has-background has-very-dark-gray-background-color']")).toBeVisible()
})