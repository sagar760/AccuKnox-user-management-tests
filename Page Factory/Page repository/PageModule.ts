import { Page } from "@playwright/test";
import { WebAction } from "../../ElementAction/WebAction";
import { PageObject } from "../Object repository/PageObject";

let elementaction: WebAction
export class PageModule {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page
        elementaction = new WebAction(this.page)
    }

    pageObject = new PageObject()

    async NavigateUrl(): Promise<void> {
        await elementaction.navigateToUrl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }

    async ClickToUsername(): Promise<void> {
        await elementaction.clickElemet(this.pageObject.Username)
    }

    async EnterDataInUsername(text: string): Promise<void> {
        await elementaction.EnterElementText(this.pageObject.Username, text)
    }

    async ClickToPassword(): Promise<void> {
        await elementaction.clickElemet(this.pageObject.Password)
    }

    async EnterDataInPassword(text: string): Promise<void> {
        await elementaction.EnterElementText(this.pageObject.Password, text)
    }

    async ClickToLoginButton(): Promise<void> {
        await elementaction.clickElemet(this.pageObject.LoginButton)
    }

    async ClickOnTheSidebarButton(text: string): Promise<void> {
        await elementaction.clickElemet(`//li[@class='oxd-main-menu-item-wrapper'] //span[normalize-space()='${text}']`)
    }

    async verifyTheBreadcrumbText(text: string): Promise<void> {
        await elementaction.verifyElement_Text(this.pageObject.Breadcrumb, text)
    }

    async ClickOnTheSaveButton(): Promise<void> {
        await elementaction.clickElemet(this.pageObject.AddEmployeeSaveButton)
    }

    async ClickOnTheAddButton(): Promise<void> {
        await elementaction.clickElemet(this.pageObject.AddButton)
    }

    async ClickOnTheDropdown(index: string): Promise<void> {
        await elementaction.clickElemet(`(//div[@class='oxd-select-text-input'])[${index}]`)
    }

    async ClickOnTheDropdownOptions(text: string): Promise<void> {
        await elementaction.clickElemet(`//div[@class='oxd-select-option'] //span[text()='${text}']`)
    }

    async ClickOnTheDropdownOption(text: string): Promise<void> {
        await elementaction.clickElemet(`(//div[@class='oxd-autocomplete-option']//span[text()='${text}'])[1]`)
    }

    async ClickOnTheInputfield(index: string): Promise<void> {
        await elementaction.clickElemet(`(//input[@class='oxd-input oxd-input--active'])[${index}]`)
        await this.page.waitForTimeout(2000)
    }

    async EnterDataOnTheInputfield(text: string): Promise<void> {
        await elementaction.EnterElementText(this.pageObject.UserInputField, text)
        await this.page.waitForTimeout(2000)
    }

    async EnterDataOnTheUpdatedUserInputfield(text: string): Promise<void> {
        await elementaction.EnterElementText(this.pageObject.UpdatedUserInputField, text)
        await this.page.waitForTimeout(2000)
    }

    async ClearTheInputField(): Promise<void> {
        await elementaction.clearField(this.pageObject.UserInputField)
    }

    async ClickOnTheEmployeeNameField(): Promise<void> {
        await elementaction.clickElemet(this.pageObject.EmployeeName)
    }

    async EnterDataOnTheEmployeeNameField(text: string): Promise<void> {
        await elementaction.EnterElementText(this.pageObject.ActiveEmployeeName, text)
    }

    async ClickOnTheAddEmployeeNameField(text: string): Promise<void> {
        await elementaction.clickElemet(`//input[@name="${text}"]`)
    }

    async EnterDataOnTheAddEmployeeNameField(text: string, value: string): Promise<void> {
        await elementaction.EnterElementText(`//input[@name="${text}"]`, value)
    }

    async ClickOnTheAddEmployeeButton(): Promise<void> {
        await elementaction.clickElemet(this.pageObject.AddEmployeeButton)
    }

    async verifyTheTootipMessageisdisplayed(): Promise<void> {
        await elementaction.waitForElement(this.pageObject.SuccessToolTipmessage)
    }

    async VerifyThatSearchedResultIsDisplayed(index: string, text: string): Promise<void> {
        await elementaction.verifyElement_Text(`(//div[@class='oxd-table-card']//div[@class='oxd-table-cell oxd-padding-cell'])[${index}] //div`, text)
    }

    async clickonthePencilButton(index: string): Promise<void> {
        await elementaction.clickElemet(`(//i[@class='oxd-icon bi-pencil-fill'])[${index}]`)
    }

    async clickontheDeleteButton(index: string): Promise<void> {
        await elementaction.clickElemet(`(//i[@class='oxd-icon bi-trash'])[${index}]`)
    }

    async ConfirmDeleteButton(): Promise<void> {
        await elementaction.clickElemet(this.pageObject.DeleteButton)
    }
}