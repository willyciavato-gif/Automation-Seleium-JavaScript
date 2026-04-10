const { Builder, By } = require("selenium-webdriver");

async function ejercicioLogin() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get("http://factorlink-frontend-s3-buckets.s3-website-us-east-1.amazonaws.com/login");

    await driver.findElement(By.name("email")).sendKeys("correo@prueba.com");
    await driver.findElement(By.name("password")).sendKeys("123456");

    await driver.sleep(2000); // 👈 pausa para verlo

    console.log("✅ Escribió en los campos correctamente");
  } catch (error) {
    console.log("❌ Error:", error.message);
  } finally {
    await driver.quit();
  }
}

ejercicioLogin();
