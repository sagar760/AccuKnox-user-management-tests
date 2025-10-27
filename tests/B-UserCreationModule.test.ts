import { test, expect, Page } from '@playwright/test';
import { PageModule } from '../Page Factory/Page repository/PageModule';
import { PageTestData } from '../TestData/PageTestdata';

test.describe('OrangeHRM User Creation Module', () => {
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

  test('Verify that the user can add a new user successfully.', async ({ page }) => {
    await test.step('click on the PIM button', async () => {
      await pageModules.ClickOnTheSidebarButton(PageTestData.PIM);
    })
    await test.step('click on the Add Employee button', async () => {
      await pageModules.ClickOnTheAddEmployeeButton();
    })
    await test.step('click on the First name Field', async () => {
      await pageModules.ClickOnTheAddEmployeeNameField(PageTestData.fistName);
    })
    await test.step('Enter data on the First name Field', async () => {
      await pageModules.EnterDataOnTheAddEmployeeNameField(PageTestData.fistName, PageTestData.Testf);
    })
    await test.step('click on the Middle name Field', async () => {
      await pageModules.ClickOnTheAddEmployeeNameField(PageTestData.middleName);
    })
    await test.step('Enter data on the Middle name Field', async () => {
      await pageModules.EnterDataOnTheAddEmployeeNameField(PageTestData.middleName, PageTestData.M);
    })
    await test.step('click on the Last name Field', async () => {
      await pageModules.ClickOnTheAddEmployeeNameField(PageTestData.lastName);
    })
    await test.step('Enter data on the Last name Field', async () => {
      await pageModules.EnterDataOnTheAddEmployeeNameField(PageTestData.lastName, PageTestData.Employee);
    })
    await test.step('click on the Save button', async () => {
      await pageModules.ClickOnTheSaveButton()
      await page.waitForTimeout(2000);
    })
    await test.step('Click on the Admin button', async () => {
      await pageModules.ClickOnTheSidebarButton(PageTestData.username);
      await page.waitForTimeout(3000);
    });
    await test.step('Verify the "User Management" breadcrumb is visible', async () => {
      await pageModules.verifyTheBreadcrumbText(PageTestData.User_Management);
    });
    await test.step('Click on the Add button', async () => {
      await pageModules.ClickOnTheAddButton()
    })
    await test.step('Click on the Role Dropdown', async () => {
      await pageModules.ClickOnTheDropdown(PageTestData.TestData1)
    })
    await test.step('Click on the Role Dropdown Options', async () => {
      await pageModules.ClickOnTheDropdownOptions(PageTestData.username)
    })
    await test.step('Click on the Status Dropdown', async () => {
      await pageModules.ClickOnTheDropdown(PageTestData.TestData2)
    })
    await test.step('Click on the Status Dropdown Options', async () => {
      await pageModules.ClickOnTheDropdownOptions(PageTestData.Enabled)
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
    await test.step('Click on the User name field', async () => {
      await pageModules.ClickOnTheInputfield(PageTestData.TestData2)
    })
    await test.step('Enter the user name', async () => {
      await pageModules.EnterDataOnTheInputfield(PageTestData.Testuser)
    })
    await test.step('click on the Password field', async () => {
      await pageModules.ClickOnTheInputfield(PageTestData.TestData2)
    })
    await test.step('Enter the password', async () => {
      await pageModules.EnterDataOnTheInputfield(PageTestData.UserPassword)
    })
    await test.step('click on the Confirm Password field', async () => {
      await pageModules.ClickOnTheInputfield(PageTestData.TestData3)
    })
    await test.step('Enter the Confirm password', async () => {
      await pageModules.EnterDataOnTheInputfield(PageTestData.UserPassword)
    })
    await test.step('click on the Save button', async () => {
      await pageModules.ClickOnTheSaveButton()
      await page.waitForTimeout(2000)
    })
    await test.step('verify the successful Tooltip message box is displayed', async () => {
      await pageModules.verifyTheTootipMessageisdisplayed()
    })
  });
});
