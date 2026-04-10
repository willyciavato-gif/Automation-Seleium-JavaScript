const { Builder, By, until } = require('selenium-webdriver');

async function login() {
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    await driver.get('http://factorlink-frontend-s3-buckets.s3-website-us-east-1.amazonaws.com/login');

    // Email
    await driver.findElement(By.name('email')).sendKeys('usuario@test.cl');

    // Password
    await driver.findElement(By.name('password')).sendKeys('Prueba1234.');

    // Botón Iniciar sesión
    const btnLogin = await driver.wait(
      until.elementLocated(By.xpath("//button[contains(text(),'Iniciar sesión')]")),
      5000
    );

    await driver.wait(until.elementIsEnabled(btnLogin), 5000);
    await btnLogin.click();

    console.log('Login realizado correctamente');

    await new Promise(r => setTimeout(r, 5000));
  } catch (error) {
    console.error('Error durante el login:', error);
  } finally {
    await driver.quit();
  }
}

// ⚠️ ESTA LÍNEA ES OBLIGATORIA
login();
