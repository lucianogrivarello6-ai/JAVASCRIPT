const STORAGE_KEY = "simulador_productos";

const inputNombre = document.querySelector("#input-nombre");
const inputPrecio = document.querySelector("#input-precio");
const inputBuscar = document.querySelector("#input-buscar");
const btnAgregar = document.querySelector("#btn-agregar");
const feedback = document.querySelector("#feedback");
const contenedorItems = document.querySelector("#contenedor-items");

function leerProductos() {
  const guardado = localStorage.getItem(STORAGE_KEY);
  return guardado ? JSON.parse(guardado) : [];
}

function guardarProductos(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

function formatearPrecio(valor) {
  return `$${Number(valor).toLocaleString("es-AR")}`;
}

function mostrarFeedback(mensaje) {
  feedback.textContent = mensaje;
}

function eliminarProducto(idProducto) {
  const actualizados = leerProductos().filter((item) => item.id !== idProducto);
  guardarProductos(actualizados);
  renderizarProductos(inputBuscar.value);
  mostrarFeedback("Producto eliminado.");
}

function renderizarProductos(filtroTexto = "") {
  const termino = filtroTexto.trim().toLowerCase();
  const productos = leerProductos();
  const filtrados = productos.filter((item) =>
    item.nombre.toLowerCase().includes(termino)
  );

  contenedorItems.textContent = "";

  if (filtrados.length === 0) {
    const vacio = document.createElement("p");
    vacio.className = "vacio";
    vacio.textContent = "No hay productos para mostrar.";
    contenedorItems.appendChild(vacio);
  } else {
    filtrados.forEach((producto) => {
      const precioFormateado = formatearPrecio(producto.precio);

      const tarjeta = document.createElement("article");
      tarjeta.className = "item-producto";

      const nombreEl = document.createElement("span");
      nombreEl.className = "item-producto__nombre";
      nombreEl.textContent = producto.nombre;

      const precioEl = document.createElement("span");
      precioEl.className = "item-producto__precio";
      precioEl.textContent = precioFormateado;

      const btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.className = "btn-eliminar";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.addEventListener("click", () => {
        eliminarProducto(producto.id);
      });

      tarjeta.appendChild(nombreEl);
      tarjeta.appendChild(precioEl);
      tarjeta.appendChild(btnEliminar);
      contenedorItems.appendChild(tarjeta);
    });
  }
}

function agregarProducto() {
  const nombre = inputNombre.value.trim();
  const precio = Number(inputPrecio.value);

  if (nombre !== "" && precio > 0) {
    const productos = leerProductos();
    productos.push({
      id: Date.now(),
      nombre,
      precio
    });

    guardarProductos(productos);
    renderizarProductos(inputBuscar.value);
    inputNombre.value = "";
    inputPrecio.value = "";
    inputNombre.focus();
    mostrarFeedback("Producto agregado correctamente.");
  } else {
    mostrarFeedback("Ingresá un nombre válido y un precio mayor a 0.");
  }
}

btnAgregar.addEventListener("click", agregarProducto);
inputBuscar.addEventListener("input", () => {
  renderizarProductos(inputBuscar.value);
});

renderizarProductos();