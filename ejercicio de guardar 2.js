// Lista de casos de prueba
const testCases = [
  {
    usuario: "Usuario válido",
    email: "willy.ciavato@gmail.com",
    password: "correcta",
    esperado: "OK"
  },
  {
    usuario: "Email incorrecto",
    email: "willy.ciavato+fake@gmail.com",
    password: "correcta",
    esperado: "FAIL"
  },
  {
    usuario: "Password incorrecta",
    email: "willy.ciavato@gmail.com",
    password: "incorrecta",
    esperado: "FAIL"
  }
];

// Funciones de validación simples
function validarEmail(email) {
  // Solo como ejemplo: el email válido es exactamente este
  return email === "willy.ciavato@gmail.com";
}

function validarPassword(password) {
  return password === "correcta";
}

// Ejecutar tests y generar tabla
let resultados = "Usuario,Email,Esperado,Obtenido,Estado\n";

testCases.forEach(test => {
  const emailValido = validarEmail(test.email);
  const passwordValido = validarPassword(test.password);
  const obtenido = (emailValido && passwordValido) ? "OK" : "FAIL";
  const estado = (obtenido === test.esperado) ? "PASÓ ✅" : "FALLÓ ❌";
  
  resultados += `"${test.usuario}","${test.email}","${test.esperado}","${obtenido}","${estado}"\n`;
});

console.log(resultados);
