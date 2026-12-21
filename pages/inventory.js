import { BaseClass } from "./basePage";
export class Inventroy extends BaseClass{
    constructor(page){
        super(page);
        this.page=page;
        this.menu=page.locator('#react-burger-menu-btn');
        this.Catalog = page.locator('#dynamic_catalog_sidebar_link');
        this.Slider = page.locator('#dynamic_catalog_slider_link');
        this.Title = page.locator(".title");
        this .Logout = page.locator('#logout_sidebar_link');
    }

    
        async menus(menu){
        await this.clickElement(this.menu)
        
        }
        async catalogs(){
        await this.clickElement(this.Catalog);
        }
        async sliders(){
        // await this.Slider.click();
        await this.clickElement(this.Slider);
        // let title = await this.Title.textContent();
        let title = await this.getText(this.Title);
        console.log(title);
        }
        async back(){

        await this.page.goBack();

        
        }
        async logouts(){
        // await this.Logout.click();
        await this.clickElement(this.Logout);
        }

    }
