import { Builder, Browser, By } from "selenium-webdriver";
import chrome from 'selenium-webdriver/chrome.js';

class Base {
    constructor() {
        const options = new chrome.Options();

        options.addArguments('--no-sandbox');
        options.addArguments('--disable-dev-shm-usage');
        options.addArguments('--disable-gpu');

        this.driver = new Builder()
            .forBrowser(Browser.CHROME)
            .setChromeOptions(options)
            .build();


        //locator
        this.registerLink = By.xpath("//a[@href='/register']");
        this.Gender = By.name("Gender");
        this.FirstName = By.id("FirstName");
        this.LastName = By.xpath("//input[@data-val-required='Last name is required.']");
        this.Email = By.id("Email");
        this.Password = By.id("Password");
        this.ConfirmPassword = By.id("ConfirmPassword");
        this.registerbtn = By.id("register-button");
    }

    async browserOpen() {
       // this.driver = await this.driver;
        await this.driver.get("https://demowebshop.tricentis.com/");
        //this.driver.findElement(this.registerLink).click();
    }

    async registershop(){
        await this.driver.findElement(this.registerLink).click();
    }

    async enterGender(){
        await this.driver.findElement(this.Gender).click();
    }
    
    async enterFirstname(){
        await this.driver.findElement(this.FirstName).sendKeys("Saikat");
    }

    async enterLastname(){
        await this.driver.findElement(this.LastName).sendKeys("Shuva");
    }

    async enterEmail(){
        await this.driver.findElement(this.Email).sendKeys("shuva1@gmail.com");
    }

    async enterPassword(){
        await this.driver.findElement(this.Password).sendKeys("Saikat1234");
    }

    async confirmPassword(){
        await this.driver.findElement(this.ConfirmPassword).sendKeys("Saikat1234");
    }
    async regiterbtnClick(){
        await this.driver.findElement(this.registerbtn).click();
    }

    async browserClose() {
        await this.driver.quit();
    }
}

const result = new Base();

await result.browserOpen();
await result.registershop();
await result.enterGender();
await result.enterFirstname();
await result.enterLastname();
await result.enterEmail();
await result.enterPassword();
await result.confirmPassword();
await result.regiterbtnClick();
await result.browserClose();
 

