const {Builder, By, until} = require ("selenium-webdriver");

async function testLoginFlujoFeliz() {
    let driver =await new Builder().forBrowser("chrome").build();
    try{
        
        //Ir a la pagina login
        await driver.get("http://factorlink-frontend-s3-buckets.s3-website-us-east-1.amazonaws.com/login");

        //completar campos
        await driver.findElement(By.name("email")).sendKeys("willy.ciavato@gmail.com");
        await driver.findElement(By.name("password")).sendKeys("Prueba1234.");

        //Click al ingresar
        await driver.findElement(By.xpath("//button[contains(.,'Iniciar sesión')]")).click();

        // Esperar que aparezca el modal de éxito
        const tituloModal = await driver.wait(
            until.elementLocated(By.xpath("//*[contains(.,'Inicio de sesión exitoso')]")),
            15000
        );

        console.log("Login ok - modal mostrado:", await tituloModal.getText());

        // Esperar botón Continuar y click (re-buscándolo para evitar stale)
        const btnContinuar = await driver.wait(
            until.elementLocated(By.xpath("//button[contains(.,'Continuar')]")),
            15000
        );

        await btnContinuar.click();


        // ✅ Validación REAL: ya está dentro del sistema
        await driver.wait(
            until.elementLocated(By.xpath("//*[contains(text(),'Selecciona una Entidad')]")),
            20000
        );
        

        console.log("✅ Login OK - Modal mostrado:", await tituloModal.getText());

        await driver.sleep(5000);

        //Validación (ejemplo: aparece un texto o dashboard)
        //await driver.wait(until.urlContains("dashboard"), 5000);

        // Click en "Continuar"
        await driver.findElement(By.xpath("//button[contains(.,'Continuar')]")).click();

        console.log("Flujo feliz exitoso: Entro a selección de identidad");

    } catch (error) {
        console.log("Flujo no feliz", error.message);
    } finally {
        await driver.quit();
    }
    
}

testLoginFlujoFeliz();