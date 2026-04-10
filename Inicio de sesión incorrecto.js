const { Builder, By, until } = require("selenium-webdriver");

async function testLoginCredencialesInvalidas() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get(
      "http://factorlink-frontend-s3-buckets.s3-website-us-east-1.amazonaws.com/login"
    );

    // Credenciales inválidas
    await driver.findElement(By.name("email")).sendKeys("correo_invalido@mail.com");
    await driver.findElement(By.name("password")).sendKeys("PasswordIncorrecta123");

    // Click iniciar sesión
    await driver.findElement(By.xpath("//button[contains(.,'Iniciar sesión')]")).click();

    // ✅ Validar modal de error
    const modalError = await driver.wait(
      until.elementLocated(By.xpath("//*[contains(.,'Credenciales inválidas')]")),
      10000
    );

    console.log("Test OK: Mostró modal de credenciales inválidas");
    console.log("Mensaje:", await modalError.getText());

    // (Opcional) Esperar para verlo
    await driver.sleep(3000);
  } catch (error) {
    console.log("Test falló:", error.message);
  } finally {
    await driver.quit();
  }
}

testLoginCredencialesInvalidas();
