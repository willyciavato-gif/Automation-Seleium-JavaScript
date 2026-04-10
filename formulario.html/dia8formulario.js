const { Builder, By, until } = require("selenium-webdriver");

// Array de usuarios
const usuarios = [
  { nombre: "Willy", email: "willy.ciavato@gmail.com", edad: 30 },
  { nombre: "Ana", email: "ana@example.com", edad: 17 },
  { nombre: "Pedro", email: "pedro@domain.com", edad: 25 }
];

// Validaciones
function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function validarEdad(edad) {
  return edad >= 18;
}

function validarUsuario(usuario) {
  return validarEmail(usuario.email) && validarEdad(usuario.edad);
}

// Función principal
async function automatizarUsuarios() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    // Abrir el formulario en http-server
    await driver.get("http://127.0.0.1:8080/formulario.html/formulario.html");

    // Espera extra: 2 segundos para asegurar que Chrome renderizó el DOM
    await driver.sleep(2000);

    // Espera robusta: retry hasta 15 segundos
    const nombreInput = await driver.wait(async () => {
      try {
        const el = await driver.findElement(By.id("nombre"));
        const visible = await el.isDisplayed();
        return visible ? el : false;
      } catch (err) {
        return false;
      }
    }, 15000);

    for (const usuario of usuarios) {
      await driver.findElement(By.id("nombre")).clear();
      await driver.findElement(By.id("email")).clear();
      await driver.findElement(By.id("edad")).clear();

      await driver.findElement(By.id("nombre")).sendKeys(usuario.nombre);
      await driver.findElement(By.id("email")).sendKeys(usuario.email);
      await driver.findElement(By.id("edad")).sendKeys(usuario.edad.toString());

      await driver.findElement(By.id("enviar")).click();

      if (validarUsuario(usuario)) {
        console.log(`✅ ${usuario.nombre} es un usuario válido`);
      } else {
        console.log(`❌ ${usuario.nombre} es un usuario inválido`);
      }

      await driver.sleep(1000);
    }
  } finally {
    await driver.quit();
  }
}

// Ejecutar
automatizarUsuarios();
