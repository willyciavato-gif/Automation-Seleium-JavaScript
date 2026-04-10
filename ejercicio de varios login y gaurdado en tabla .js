const { Builder, By, until } = require("selenium-webdriver");

const URL_LOGIN =
  "http://factorlink-frontend-s3-buckets.s3-website-us-east-1.amazonaws.com/login";

// 👇 Usuarios de prueba (puedes agregar más)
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
    // 1) Abrir login
    await driver.get(URL_LOGIN);

    // 2) Completar email y password
    await driver.findElement(By.name("email")).sendKeys(usuario.email);
    await driver.findElement(By.name("password")).sendKeys(usuario.password);

    // 3) Click en Iniciar sesión
    await driver.findElement(By.xpath("//button[contains(.,'Iniciar sesión')]")).click();

    // 4) Validación según lo esperado
    if (usuario.esperado === "OK") {
      // Modal de éxito
      await driver.wait(
        until.elementLocated(By.xpath("//*[contains(.,'Inicio de sesión exitoso')]")),
        15000
      );

      // Click en Continuar
      const btnContinuar = await driver.wait(
        until.elementLocated(By.xpath("//button[contains(.,'Continuar')]")),
        15000
      );
      await btnContinuar.click();

      // Validar pantalla "Selecciona una Entidad"
      await driver.wait(
        until.elementLocated(By.xpath("//*[contains(.,'Selecciona una Entidad')]")),
        20000
      );

      return "OK";
    } else {
      // Modal de credenciales inválidas
      await driver.wait(
        until.elementLocated(By.xpath("//*[contains(.,'Credenciales inválidas')]")),
        15000
      );

      return "FAIL";
    }
  } finally {
    // 5) Cerrar Chrome siempre
    await driver.quit();
  }
}

async function testLoginVariosUsuariosConResumen() {
  const resumen = []; // 👈 aquí guardamos resultados

  for (const usuario of usuarios) {
    try {
      const obtenido = await ejecutarLogin(usuario);

      const estado = obtenido === usuario.esperado ? "PASÓ ✅" : "FALLÓ ❌";

      resumen.push({
        Usuario: usuario.nombre,
        Email: usuario.email,
        Esperado: usuario.esperado,
        Obtenido: obtenido,
        Estado: estado,
      });

      console.log(`➡️ ${usuario.nombre}: ${estado}`);
    } catch (error) {
      resumen.push({
        Usuario: usuario.nombre,
        Email: usuario.email,
        Esperado: usuario.esperado,
        Obtenido: "ERROR",
        Estado: `ERROR ❌`,
      });

      console.log(`❌ ${usuario.nombre}: ERROR -> ${error.message}`);
    }
  }

  console.log("\n📌 RESUMEN FINAL:");
  console.table(resumen);
}

testLoginVariosUsuariosConResumen();
