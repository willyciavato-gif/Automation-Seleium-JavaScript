const { Builder, By, until } = require("selenium-webdriver");

async function testLoginCamposVaciosBotonDeshabilitado() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get(
      "http://factorlink-frontend-s3-buckets.s3-website-us-east-1.amazonaws.com/login"
    );

    const btnLogin = await driver.findElement(
      By.xpath("//button[contains(.,'Iniciar sesión')]")
    );

    const isEnabled = await btnLogin.isEnabled();

    if (!isEnabled) {
      console.log("Test OK: Botón 'Iniciar sesión' está deshabilitado con campos vacíos");
    } else {
      console.log("BUG: Botón 'Iniciar sesión' está habilitado sin completar campos");
    }

    await driver.sleep(2000);
  } catch (error) {
    console.log("Test falló:", error.message);
  } finally {
    await driver.quit();
  }
}

testLoginCamposVaciosBotonDeshabilitado();
