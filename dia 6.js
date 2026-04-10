/*
const productos = [
  { nombre: "Notebook", precio: 800, stock: 3 },
  { nombre: "Mouse", precio: 20, stock: 0 },
  { nombre: "Teclado", precio: 50, stock: 5 }
];

function comprarProducto(nombreProducto) {
  for (let i = 0; i < productos.length; i++) {
    const producto = productos[i];

    if (producto.nombre === nombreProducto) {
      if (producto.stock > 0) {
        producto.stock--;
        console.log("Compra realizada:", producto.nombre);
        console.log("Stock restante:", producto.stock);
        return;
      } else {
        console.log("No hay stock para:", producto.nombre);
        return;
      }
    }
  }

  console.log("Producto no encontrado");
}

// pruebas
comprarProducto("Notebook");
comprarProducto("Mouse");
comprarProducto("Celular");
comprarProducto("Notebook");
*/

const productos = [
  { nombre: "Notebook", precio: 800, stock: 3 },
  { nombre: "Mouse", precio: 20, stock: 0 },
  { nombre: "Teclado", precio: 50, stock: 5 }
];

function comprarProducto(nombreProducto){
  for (let i = 0; i < productos.length; i++) {
    const producto = productos[i];

    if (producto.nombre === nombreProducto) {
      console.log("Producto encontrado");
      if (producto.stock > 0 ) {
        producto.stock --;
        console.log("Compra realizada");
      }else {
        console.log("No hay stock");
      }
      return
    }
 
  }
  console.log("Producto no encontrado");
}

comprarProducto("Notebook");
comprarProducto("Mouse");
comprarProducto("Celular");

