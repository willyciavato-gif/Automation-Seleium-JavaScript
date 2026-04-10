const productosIniciales = [
  { nombre: "Notebook", precio: 800, stock: 3 },
  { nombre: "Mouse", precio: 20, stock: 0 },
  { nombre: "Teclado", precio: 50, stock: 5 }
];

let productos = [];

function resetearProductos() {
  productos = structuredClone(productosIniciales);
}

function mostrarProductos() {
  console.log("Productos disponibles:");
  productos.forEach(p => {
    console.log(`${p.nombre} - $${p.precio} - Stock: ${p.stock}`);
  });
}

function venderProducto(nombre) {
  const producto = productos.find(p => p.nombre === nombre);

  if (!producto) {
    console.log("❌ Producto no encontrado");
    return;
  }

  if (producto.stock <= 0) {
    console.log("❌ No hay stock disponible");
    return;
  }

  producto.stock -= 1;
  console.log(`✅ Se vendió 1 ${nombre}. Stock restante: ${producto.stock}`);
}

function agregarStock(nombre, cantidad) {
  const producto = productos.find(p => p.nombre === nombre);

  if (!producto) {
    console.log("❌ Producto no encontrado");
    return;
  }

  producto.stock += cantidad;
  console.log(`✅ Se agregaron ${cantidad} unidades de ${nombre}. Stock total: ${producto.stock}`);
}



resetearProductos();
mostrarProductos();
venderProducto("Notebook");
agregarStock("Mouse", 5);




/*function comprarProducto(nombreProducto) {
  for (let i = 0; i < productos.length; i++) {
    const producto = productos[i];

    if (producto.nombre === nombreProducto) {
      if (producto.stock > 0) {
        producto.stock--;
        return true;
      } else {
        return false;
      }
    }
  }
  return false;
}
/*let resultado = comprarProducto("Notebook");

if (resultado === true) {
  console.log("TEST OK: compra realizada");
} else {
  console.log("TEST FAIL: no se pudo comprar");
}*/

/*function ejecutarTest(nombreProducto, esperado) {
  const resultado = comprarProducto(nombreProducto);

  if (resultado === esperado) {
    console.log("TEST OK →", nombreProducto);
  } else {
    console.log("TEST FAIL →", nombreProducto);
  }
}

ejecutarTest("Notebook", true);
ejecutarTest("Notebook", true);
ejecutarTest("Notebook", true);
ejecutarTest("Notebook", false);
ejecutarTest("Mouse", false);
ejecutarTest("Celular", false);
*/
