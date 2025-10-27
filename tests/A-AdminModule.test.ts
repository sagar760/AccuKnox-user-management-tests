import { test, expect, Page } from '@playwright/test';
import { PageModule } from '../Page Factory/Page repository/PageModule';
import { PageTestData } from '../TestData/PageTestdata';

test.describe('OrangeHRM Admin Module', () => {
  let pageModules: PageModule;

  test.beforeEach(async ({ page }) => {
    pageModules = new PageModule(page);

    await pageModules.NavigateUrl();
    await pageModules.ClickToUsername();
    await pageModules.EnterDataInUsername(PageTestData.username);
    await pageModules.ClickToPassword();
    await pageModules.EnterDataInPassword(PageTestData.password);
    await pageModules.ClickToLoginButton();

    await page.waitForTimeout(3000);
  });

  test('Verify that the user can successfully navigate to the Admin module', async ({ page }) => {
    await test.step('Click on the Admin button', async () => {
      await pageModules.ClickOnTheSidebarButton(PageTestData.username);
      await page.waitForTimeout(3000);
    });

    await test.step('Verify the "User Management" breadcrumb is visible', async () => {
      await pageModules.verifyTheBreadcrumbText(PageTestData.User_Management);
    });
  });
});
