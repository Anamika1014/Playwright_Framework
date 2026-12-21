import { waitForElement } from "../utils/waitUtils";

export class BaseClass{
    constructor(page){
        this.page = page;
    }
    async clickElement(locator){
        await waitForElement(locator);
        await locator.click();
    }
    async fillText(locator,value){
        await waitForElement(locator);
        await locator.fill(value);
    }

    async getText(locator){
        return await locator.textContent();
    }

   
}