function validarUsuario(nombre) {
    // validar que no esté vacío
    if (!nombre) {
        return "Usuario invalido";
    }

     // validar que tenga mínimo 3 caracteres
    if (nombre.trim().length < 3) {
        return "Usuario invalido";
    }

    return "usuario valido"
    
}

console.log(validarUsuario("Ana"));
console.log(validarUsuario("  "));
console.log(validarUsuario("Pe"));
console.log(validarUsuario("   Pedro   "));