const { Builder, By, until } = require("selenium-webdriver");

const URL_LOGIN =
  "http://factorlink-frontend-s3-buckets.s3-website-us-east-1.amazonaws.com/login";

const usuarios = [
  {
    nombre: "Usuario válido",
    email: "willy.ciavato@gmail.com",
    password: "Prueba1234.",
    esperado: "OK",
  },
  {
    nombre: "Email incorrecto",
    email: "willy.ciavato+fake@gmail.com",
    password: "Prueba1234.",
    esperado: "FAIL",
  },
  {
    nombre: "Password incorrecta",
    email: "willy.ciavato@gmail.com",
    password: "Mala1234",
    esperado: "FAIL",
  },
];

async function ejecutarLogin(usuario) {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get(URL_LOGIN);

    await driver.findElement(By.name("email")).sendKeys(usuario.email);
    await driver.findElement(By.name("password")).sendKeys(usuario.password);

    await driver.findElement(By.xpath("//button[contains(.,'Iniciar sesión')]")).click();

    if (usuario.esperado === "OK") {
      await driver.wait(
        until.elementLocated(By.xpath("//*[contains(.,'Inicio de sesión exitoso')]")),
        15000
      );

      const btnContinuar = await driver.wait(
        until.elementLocated(By.xpath("//button[contains(.,'Continuar')]")),
        15000
      );
      await btnContinuar.click();

      await driver.wait(
        until.elementLocated(By.xpath("//*[contains(.,'Selecciona una Entidad')]")),
        20000
      );

      return "OK";
    } else {
      await driver.wait(
        until.elementLocated(By.xpath("//*[contains(.,'Credenciales inválidas')]")),
        15000
      );

      return "FAIL";
    }
  } finally {
    await driver.quit();
  }
}

async function testLoginVariosUsuarios() {
  for (const usuario of usuarios) {
    try {
      const resultado = await ejecutarLogin(usuario);

      if (resultado === usuario.esperado) {
        console.log(`✅ ${usuario.nombre}: PASÓ (${resultado})`);
      } else {
        console.log(
          `❌ ${usuario.nombre}: FALLÓ (esperado ${usuario.esperado} pero fue ${resultado})`
        );
      }
    } catch (error) {
      console.log(`❌ ${usuario.nombre}: ERROR -> ${error.message}`);
    }
  }
}

testLoginVariosUsuarios();
