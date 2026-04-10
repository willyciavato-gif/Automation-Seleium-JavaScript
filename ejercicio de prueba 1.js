function validarUsuario(nombre) {

    // 1️⃣ Validar que el valor exista y sea un string
    if (typeof nombre !== "string") {
        return "Usuario invalido";
    }

    // 2️⃣ Eliminar espacios al inicio y al final
    let nombreLimpio = nombre.trim();

    // 3️⃣ Validar que no quede vacío después del trim
    if (nombreLimpio.length === 0) {
        return "Usuario invalido";
    }

    // 4️⃣ Validar que tenga al menos 3 caracteres
    if (nombreLimpio.length < 3) {
        return "Usuario invalido";
    }

    // 5️⃣ Validar que solo contenga letras (incluyendo tildes y ñ)
    if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/.test(nombreLimpio)) {
        return "Usuario invalido";
    }

    // 6️⃣ Si pasa todas las validaciones, es válido
    return "Usuario valido";
}

console.log(validarUsuario("Ana"));           // ✅ válido
console.log(validarUsuario("Pe"));            // ❌ inválido
console.log(validarUsuario("   "));           // ❌ inválido
console.log(validarUsuario("Juan Carlos"));   // ✅ válido
console.log(validarUsuario("Juan123"));       // ❌ inválido
console.log(validarUsuario(null));            // ❌ inválido

