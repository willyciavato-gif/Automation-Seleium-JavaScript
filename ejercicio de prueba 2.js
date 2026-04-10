function validarPassword(password) {

    // 1️⃣ Validar que sea string
    if (typeof password !== "string") {
        return "Password invalido";
    }

    // 2️⃣ Validar mínimo 8 caracteres
    if (password.length < 8) {
        return "Password invalido";
    }

    // 3️⃣ Validar que tenga al menos un número
    if (!/[0-9]/.test(password)) {
        return "Password invalido";
    }

    // 4️⃣ Validar que tenga al menos una mayúscula
    if (!/[A-Z]/.test(password)) {
        return "Password invalido";
    }

    // 5️⃣ Validar que tenga al menos un carácter especial
    if (!/[!@#$%^&*]/.test(password)) {
        return "Password invalido";
    }

    // 5️⃣ Si pasa todas las validaciones
    return "Password valido";
}

console.log(validarPassword("abc123"));       // ❌ menos de 8
console.log(validarPassword("abcdefgh"));     // ❌ sin número ni mayúscula
console.log(validarPassword("abcdefg1"));     // ❌ sin mayúscula
console.log(validarPassword("Abcdefgh"));     // ❌ sin número
console.log(validarPassword("Abcdefg1"));     // ✅ válido
console.log(validarPassword("Abcdefg1"));     // ❌ sin especial
console.log(validarPassword("Abcdefg1@"));    // ✅ válido
console.log(validarPassword("abcdefg1@"));    // ❌ sin mayúscula
console.log(validarPassword("ABCDEFG@"));     // ❌ sin número

