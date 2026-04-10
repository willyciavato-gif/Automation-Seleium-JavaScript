const emailCorrecto = "qa@test.com";
const passwordCorrecta = "123456";

let intentos = 0;

 if (intentos >= 3) {
      return "Usuario bloqueado";
   }

function login(email, password) {
   if (email === emailCorrecto && password === passwordCorrecta) {
      return "Login exitoso";
   } else {
      return "Credenciales inválidas";
   } 
}

console.log(login("qa@test.com", "123456"))     // debería ser exitoso
console.log(login("qa@test.com", "111111"))     // inválido
console.log(login("fake@test.com", "123456"))   // inválido
console.log(login("fake@test.com", "000000"))   // inválido