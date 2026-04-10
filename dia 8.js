const usuarios = [
  { nombre: "Willy", email: "willy.ciavato@gmail.com", edad: 30 },
  { nombre: "Ana", email: "ana@example.com", edad: 17 },
  { nombre: "Pedro", email: "pedro@domain.com", edad: 25 }
];

function validarEmail(email) {
  // Regex para email válido
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function validarEdad(edad) {
  return edad >= 18;
}

function validarUsuario(usuario) {
  if (!validarEmail(usuario.email)) {
    return false;
  }
  if (!validarEdad(usuario.edad)) {
    return false;
  }
  return true;
}

usuarios.forEach(usuario => {
  if (validarUsuario(usuario)) {
    console.log(` ${usuario.nombre} es un usuario válido`);
  } else {
    console.log(` ${usuario.nombre} es un usuario inválido`);
  }
});
