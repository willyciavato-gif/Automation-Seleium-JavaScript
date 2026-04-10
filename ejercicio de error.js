const { Builder, By, until } = require("selenium-webdriver");

async function testAccesoDashboardSinLogin() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    // 1) Ir directo al dashboard sin login
    await driver.get("http://factorlink-frontend-s3-buckets.s3-website-us-east-1.amazonaws.com/dashboard");

    // 2) Validar redirección a login
    await driver.wait(until.urlContains("/login"), 15000);

    const urlActual = await driver.getCurrentUrl();
    console.log("✅ Test OK: Redirigió a login. URL actual:", urlActual);

    // 3) Validación extra: que exista el botón "Iniciar sesión"
    await driver.wait(
      until.elementLocated(By.xpath("//button[contains(.,'Iniciar sesión')]")),
      15000
    );

    console.log("✅ Confirmado: pantalla de login visible");

    await driver.sleep(2000);
  } catch (error) {
    console.log("❌ Test falló:", error.message);
  } finally {
    await driver.quit();
  }
}

testAccesoDashboardSinLogin();
