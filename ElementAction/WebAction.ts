import { expect, Page } from "@playwright/test";

const waitforElement = 30000
export class WebAction {
    readonly page: Page
    constructor(page: Page) {
        this.page = page
    }

    async navigateToUrl(url: string) {
        await this.page.goto(url);
    }

    async waitForElement(locator:string):Promise<void>{
        await this.page.waitForSelector(locator,{
            timeout:waitforElement
        })
    }

    async clickElemet(locator:string){
        await this.waitForElement(locator)
        await this.page.locator(locator).click()
    }

    async EnterElementText(locator:string,value:string):Promise<void>{
        await this.waitForElement(locator)
        await this.page.locator(locator).fill(value)
    }

    async ElementIsVisible(locator:string):Promise<void>{
        await this.waitForElement(locator)
    }

    async verifyElement_Text(locator: string, text: string): Promise<void> {
        await this.waitForElement(locator);
        const textValue = await this.page.innerText(locator);
        const lines = textValue.split('\n');
        expect(lines[0].trim()).toBe(text);
    }

    async clearField(locator: string): Promise<void> {
        await this.waitForElement(locator);
        const field = this.page.locator(locator);
        await field.click();
        await field.press('Control+A');
        await field.press('Delete');
    }
}