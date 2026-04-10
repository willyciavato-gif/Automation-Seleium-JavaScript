const { Builder, By, until } = require("selenium-webdriver");

async function testSeleccionEntidad() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get("http://factorlink-frontend-s3-buckets.s3-website-us-east-1.amazonaws.com/login");

    await driver.findElement(By.name("email")).sendKeys("willy.ciavato@gmail.com");
    await driver.findElement(By.name("password")).sendKeys("Prueba1234.");

    await driver.findElement(By.xpath("//button[contains(.,'Iniciar sesión')]")).click();

    // Modal de éxito
    await driver.wait(
      until.elementLocated(By.xpath("//*[contains(.,'Inicio de sesión exitoso')]")),
      15000
    );

    // Click Continuar
    const btnContinuar = await driver.wait(
      until.elementLocated(By.xpath("//button[contains(.,'Continuar')]")),
      15000
    );
    await btnContinuar.click();

    // Validar pantalla siguiente
    await driver.wait(
      until.elementLocated(By.xpath("//*[contains(.,'Selecciona una Entidad')]")),
      20000
    );

    //Hacer click en la entidad willy
    const entidadWilliams = await driver.wait(
        until.elementLocated(By.xpath("//*[contains(.,'WILLIAMS ALEXAND')]")),
        20000
    );

    await entidadWilliams.click();

    console.log("Entidad seleccionada: Williams Alexander");

    //Espera que cargue la sigiente pantalla
    await driver.sleep(4000);

    await driver.wait(until.urlContains("/dashboard"), 15000);

const urlActual = await driver.getCurrentUrl();
console.log("✅ Entró al dashboard. URL actual:", urlActual);


  } catch (error) {
    console.log("Test falló:", error.message);
  } finally {
    await driver.quit();
  }
}

testSeleccionEntidad();
