import { BaseClass } from "./basePage";

export class LoginPage extends BaseClass{
    constructor(page){
        super(page);
        this.page = page;
        this.userName = page.getByPlaceholder('Username');
        this.passWord = page.getByPlaceholder('Password');
        this.loginButton = page.locator('#login-button');
    }

    async login(username,password){
        
        // await this.userName.fill(username);
        await this.fillText(this.userName,username);
        // await this.passWord.fill(password);
        await this.fillText(this.passWord,password);
        // await this.loginButton.click();
        await this.clickElement(this.loginButton);
    }
}