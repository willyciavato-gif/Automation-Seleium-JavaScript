function validarPassword(password) {

    // 1️⃣ Crear arreglo para almacenar errores
    let errores = [];

    // 2️⃣ Validar que sea string
    if (typeof password !== "string") {
        errores.push("El password debe ser texto");
    } else {

        // 3️⃣ Validar mínimo 8 caracteres
        if (password.length < 8) {
            errores.push("Debe tener al menos 8 caracteres");
        }

        // 4️⃣ Validar que tenga al menos un número
        if (!/[0-9]/.test(password)) {
            errores.push("Debe contener al menos un número");
        }

        // 5️⃣ Validar que tenga al menos una mayúscula
        if (!/[A-Z]/.test(password)) {
            errores.push("Debe contener al menos una letra mayúscula");
        }

        // 6️⃣ Validar que tenga al menos un carácter especial
        if (!/[^A-Za-z0-9\s]/.test(password)) {
            errores.push("Debe contener al menos un carácter especial");
        }

        if (password.includes(" ")) {
            errores.push("El password no debe contener espacios");
        }

    }


    // 7️⃣ Si hay errores, devolverlos
    if (errores.length > 0) {
        return errores;
    }

    // 8️⃣ Si no hay errores
    return "Password valido";
}

console.log(validarPassword("Prueba1234."));
