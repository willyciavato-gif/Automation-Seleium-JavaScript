const XLSX = require("xlsx");

// Tus casos de prueba
const testCases = [
  { usuario: "Usuario válido", email: "willy.ciavato@gmail.com", password: "correcta", esperado: "OK" },
  { usuario: "Email incorrecto", email: "willy.ciavato+fake@gmail.com", password: "correcta", esperado: "FAIL" },
  { usuario: "Password incorrecta", email: "willy.ciavato@gmail.com", password: "incorrecta", esperado: "FAIL" },
  { usuario: "Email y Password incorrectos", email: "fake@gmail.com", password: "12345", esperado: "FAIL" }
];

// Funciones de validación
function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email) && email === "willy.ciavato@gmail.com";
}

function validarPassword(password) {
  return password === "correcta";
}

// Generar los resultados para Excel
const resultados = testCases.map(test => {
  const emailValido = validarEmail(test.email);
  const passwordValido = validarPassword(test.password);
  const obtenido = (emailValido && passwordValido) ? "OK" : "FAIL";
  const estado = (obtenido === test.esperado) ? "PASÓ ✅" : "FALLÓ ❌";
  return {
    Usuario: test.usuario,
    Email: test.email,
    Esperado: test.esperado,
    Obtenido: obtenido,
    Estado: estado
  };
});

// Crear hoja de Excel
const ws = XLSX.utils.json_to_sheet(resultados);
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, "Resultados");

// Guardar archivo Excel
XLSX.writeFile(wb, "resultados_tests.xlsx");
console.log("Archivo Excel generado correctamente ✅");
