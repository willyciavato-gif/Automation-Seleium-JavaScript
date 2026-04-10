function validarEmail(email) {

     if (typeof email !== "string") {
        return "Email invalido";
    }

    // 2️⃣ Validar mínimo 8 caracteres
    if (email.length < 8) {
        return "Email invalido";
    }

    // 5️⃣ Validar que no tenga espacios
    if (/\s/.test(email)) {
        return "Email invalido";
    }

    // 5️⃣ Si pasa todas las validaciones
    return "Email valido";
}

console.log(validarEmail(""));
// ["El email no puede estar vacío"]

console.log(validarEmail("ana"));
// [
//   "Debe contener @",
//   "Debe contener un punto después del @"
// ]

console.log(validarEmail("ana @gmail"));
// [
//   "No debe contener espacios",
//   "Debe contener un punto después del @"
// ]

console.log(validarEmail("ana@gmail.com"));
// "Email válido"
