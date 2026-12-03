const CLAVE_STORAGE = "simulador_electrodomesticos";

const inputNombre = document.querySelector("#input-nombre");
const inputPrecio = document.querySelector("#input-precio");
const inputBuscar = document.querySelector("#input-buscar");
const btnAgregar = document.querySelector("#btn-agregar");
const feedback = document.querySelector("#feedback");
const contenedorItems = document.querySelector("#contenedor-items");

function obtenerProductos() {
  const datosGuardados = localStorage.getItem(CLAVE_STORAGE);
  return datosGuardados ? JSON.parse(datosGuardados) : [];
}

function guardarProductos(productos) {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(productos));
}

function mostrarMensaje(texto) {
  feedback.textContent = texto;
}

function borrarProducto(idProducto) {
  const restantes = obtenerProductos().filter((item) => item.id !== idProducto);
  guardarProductos(restantes);
  renderizarItems(inputBuscar.value);
  mostrarMensaje("Producto eliminado.");
}

function renderizarItems(textoFiltro = "") {
  const busqueda = textoFiltro.trim().toLowerCase();
  const productos = obtenerProductos();
  const visibles = productos.filter((item) =>
    item.nombre.toLowerCase().includes(busqueda)
  );

  contenedorItems.textContent = "";

  if (visibles.length === 0) {
    const aviso = document.createElement("p");
    aviso.className = "mensaje-vacio";
    aviso.textContent = "No hay electrodomésticos para mostrar.";
    contenedorItems.appendChild(aviso);
  } else {
    visibles.forEach((producto) => {
      const fila = document.createElement("div");
      fila.className = "item-producto";

      const nombreSpan = document.createElement("span");
      nombreSpan.className = "item-producto__nombre";
      nombreSpan.textContent = producto.nombre;

      const precioSpan = document.createElement("span");
      precioSpan.className = "item-producto__precio";
      precioSpan.textContent = "$" + Number(producto.precio).toLocaleString("es-AR");

      const btnBorrar = document.createElement("button");
      btnBorrar.type = "button";
      btnBorrar.className = "btn-borrar";
      btnBorrar.textContent = "Eliminar";
      btnBorrar.addEventListener("click", () => {
        borrarProducto(producto.id);
      });

      fila.appendChild(nombreSpan);
      fila.appendChild(precioSpan);
      fila.appendChild(btnBorrar);
      contenedorItems.appendChild(fila);
    });
  }
}

function agregarProducto() {
  const nombre = inputNombre.value.trim();
  const precio = Number(inputPrecio.value);

  if (nombre !== "" && precio > 0) {
    const productos = obtenerProductos();
    productos.push({
      id: Date.now(),
      nombre: nombre,
      precio: precio
    });

    guardarProductos(productos);
    renderizarItems(inputBuscar.value);
    inputNombre.value = "";
    inputPrecio.value = "";
    inputNombre.focus();
    mostrarMensaje("Producto agregado.");
  } else {
    mostrarMensaje("Completá un nombre y un precio mayor a 0.");
  }
}

btnAgregar.addEventListener("click", agregarProducto);
inputBuscar.addEventListener("input", () => {
  renderizarItems(inputBuscar.value);
});

renderizarItems();