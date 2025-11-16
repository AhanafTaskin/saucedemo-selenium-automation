const {Builder, By, Key, Browser } = require("selenium-webdriver");

const driver = new Builder().forBrowser(Browser.CHROME).build();

async function runTest(){
    await driver.get("https://www.saucedemo.com/");
    await driver.manage().window().maximize();
    await driver.findElement(By.id("user-name")).sendKeys("error_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce");
    await driver.findElement(By.id("login-button")).click();
    await driver.findElement(By.xpath("//button[@id='add-to-cart-sauce-labs-bike-light']")).click();
    await driver.findElement(By.xpath("//div[@id='shopping_cart_container']/descendant::a[@class='shopping_cart_link']")).click();
    await driver.findElement(By.id("react-burger-menu-btn")).click();
    await driver.findElement(By.id("logout_sidebar_link")).click();
    await driver.quit();
}

runTest();
