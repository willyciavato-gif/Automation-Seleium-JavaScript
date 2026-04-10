const { Builder, By, until } = require("selenium-webdriver");

async function testLoginValidacionesBlurEmailYPassword() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get(
      "http://factorlink-frontend-s3-buckets.s3-website-us-east-1.amazonaws.com/login"
    );

    const inputEmail = await driver.findElement(By.name("email"));
    const inputPassword = await driver.findElement(By.name("password"));

    // 1) Activar validación de Email (focus + blur)
    await inputEmail.click();
    await inputPassword.click();

    await driver.wait(
      until.elementLocated(By.css("input[name='email'][aria-invalid='true']")),
      8000
    );

    console.log("sEmail quedó inválido (rojo)");

    // 2) Activar validación de Password (focus + blur)
    await inputPassword.click();
    await inputEmail.click();

    await driver.wait(
      until.elementLocated(By.css("input[name='password'][aria-invalid='true']")),
      8000
    );

    console.log("Password quedó inválido (rojo)");

    await driver.sleep(2000);
  } catch (error) {
    console.log("Test falló:", error.message);
  } finally {
    await driver.quit();
  }
}

testLoginValidacionesBlurEmailYPassword();
