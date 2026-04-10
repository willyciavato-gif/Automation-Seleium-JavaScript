const { Builder, By, until } = require("selenium-webdriver");
const fs = require("fs");

const URL_LOGIN =
  "http://factorlink-frontend-s3-buckets.s3-website-us-east-1.amazonaws.com/login";

// 👇 Usuarios de prueba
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

// 👇 convierte tu resumen (array de objetos) en texto CSV
function convertirACSV(resumen) {
  const headers = ["Usuario", "Email", "Esperado", "Obtenido", "Estado"];
  const filas = resumen.map((fila) =>
    headers.map((h) => `"${(fila[h] ?? "").toString().replace(/"/g, '""')}"`).join(",")
  );

  return [headers.join(","), ...filas].join("\n");
}

async function testLoginVariosUsuariosConResumenYCSV() {
  const resumen = [];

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
        Estado: `ERROR ❌ (${error.message})`,
      });

      console.log(`❌ ${usuario.nombre}: ERROR -> ${error.message}`);
    }
  }

  console.log("\n📌 RESUMEN FINAL:");
  console.table(resumen);

  // ✅ Guardar CSV
  const csv = convertirACSV(resumen);
  fs.writeFileSync("reporte_login.csv", csv, "utf8");

  console.log("\n📄 Reporte generado: reporte_login.csv ✅");
}

testLoginVariosUsuariosConResumenYCSV();
