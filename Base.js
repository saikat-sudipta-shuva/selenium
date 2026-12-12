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
        this.registerLink = By.xpath("//a[text()='Register']")
    }

    async browserOpen() {
        this.driver = await this.driver;
        await this.driver.get("https://demowebshop.tricentis.com/");
        this.driver.findElement(this.registerLink).click();
    }

    async browserClose() {
        await this.driver.quit();
    }
}

const result = new Base();

await result.browserOpen();
//await result.browserClose();

 