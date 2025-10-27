import { test, expect, Page } from '@playwright/test';
import { PageModule } from '../Page Factory/Page repository/PageModule';
import { PageTestData } from '../TestData/PageTestdata';

test.describe('OrangeHRM Edit User Module', () => {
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

    test('Verify that the user can edit user details successfully.', async ({ page }) => {
        await test.step('Click on the Admin button', async () => {
            await pageModules.ClickOnTheSidebarButton(PageTestData.username);
            await page.waitForTimeout(3000);
        });
        await test.step('Verify the "User Management" breadcrumb is visible', async () => {
            await pageModules.verifyTheBreadcrumbText(PageTestData.User_Management);
        });
        await test.step('click on the User name field', async () => {
            await pageModules.ClickOnTheInputfield(PageTestData.TestData2)
        })
        await test.step('Enter the username', async () => {
            await pageModules.EnterDataOnTheInputfield(PageTestData.Testuser)
        })
        await test.step('Click on the Role Dropdown', async () => {
            await pageModules.ClickOnTheDropdown(PageTestData.TestData1)
        })
        await test.step('Click on the Role Dropdown Options', async () => {
            await pageModules.ClickOnTheDropdownOptions(PageTestData.username)
        })
        await test.step('Click on the Employeee name field', async () => {
            await pageModules.ClickOnTheEmployeeNameField()
        })
        await test.step('Enter the Employeee name', async () => {
            await pageModules.EnterDataOnTheEmployeeNameField(PageTestData.Test_Employee)
            await page.waitForTimeout(3000)
        })
        await test.step('Select the Employeee name', async () => {
            await pageModules.ClickOnTheDropdownOption(PageTestData.Test_Employee)
        })
        await test.step('Click on the Status Dropdown', async () => {
            await pageModules.ClickOnTheDropdown(PageTestData.TestData2)
        })
        await test.step('Click on the Status Dropdown Options', async () => {
            await pageModules.ClickOnTheDropdownOptions(PageTestData.Enabled)
        })
        await test.step('click on the search button', async () => {
            await pageModules.ClickOnTheSaveButton()
            await page.waitForTimeout(2000)
        })
        await test.step('verify that searched user name is displayed successfully.', async () => {
            await pageModules.VerifyThatSearchedResultIsDisplayed(PageTestData.TestData2, PageTestData.Testuser)
        })
        await test.step('click on the pencil button', async () => {
            await pageModules.clickonthePencilButton(PageTestData.TestData1)
        })
        await test.step('Click on the User name field', async () => {
            await pageModules.ClickOnTheInputfield(PageTestData.TestData2)
        })
        await test.step('Clear the User name field', async () => {
            await pageModules.ClearTheInputField()
        })
        await test.step('Enter the user name', async () => {
            await pageModules.EnterDataOnTheUpdatedUserInputfield(PageTestData.Updateduser)
        })
        await test.step('click on the save button', async () => {
            await pageModules.ClickOnTheSaveButton()
            await page.waitForTimeout(2000)
        })
        await test.step('verify the successful Tooltip message box is displayed', async () => {
            await pageModules.verifyTheTootipMessageisdisplayed()
        })
    });
});
