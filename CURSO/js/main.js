const productos = [
  { id: 1, nombre: "Teclado mecánico", precio: 45000 },
  { id: 2, nombre: "Mouse inalámbrico", precio: 22000 },
  { id: 3, nombre: "Monitor 24''", precio: 180000 }
];

const formProducto = document.querySelector("#form-producto");
const inputNombre = document.getElementById("input-nombre");
const inputPrecio = document.getElementById("input-precio");
const inputBuscar = document.querySelector("#input-buscar");
const contenedorItems = document.getElementById("contenedor-items");
const feedbackEl = document.querySelector("#feedback");

let ultimoIdAgregado = null;
let timeoutFeedback = null;

function formatearPrecio(valor) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(valor);
}

function mostrarFeedback(mensaje, tipo = "info") {
  feedbackEl.textContent = mensaje;
  feedbackEl.className = `feedback feedback--visible feedback--${tipo}`;

  clearTimeout(timeoutFeedback);
  timeoutFeedback = setTimeout(() => {
    feedbackEl.className = "feedback";
    feedbackEl.textContent = "";
  }, 3000);
}

function obtenerSiguienteId() {
  let siguiente = 1;
  if (productos.length > 0) {
    siguiente = Math.max(...productos.map((item) => item.id)) + 1;
  }
  return siguiente;
}

function eliminarProductoPorId(idEliminar) {
  const indice = productos.findIndex((item) => item.id === idEliminar);

  if (indice !== -1) {
    const nombreEliminado = productos[indice].nombre;
    productos.splice(indice, 1);
    filtrarYRenderizar();
    mostrarFeedback(`Se eliminó "${nombreEliminado}" de la lista.`, "info");
  }
}

function renderizarProductos(lista = productos) {
  contenedorItems.textContent = "";

  if (lista.length === 0) {
    const itemVacio = document.createElement("li");
    itemVacio.className = "item-vacio";
    itemVacio.textContent = "No hay productos para mostrar.";
    contenedorItems.appendChild(itemVacio);
  } else {
    lista.forEach((producto) => {
      const precioTexto = formatearPrecio(producto.precio);

      const itemLi = document.createElement("li");
      itemLi.className = "item-producto";
      if (producto.id === ultimoIdAgregado) {
        itemLi.classList.add("item-producto--nuevo");
      }

      const infoDiv = document.createElement("div");
      infoDiv.className = "item-producto__info";

      const tituloH3 = document.createElement("h3");
      tituloH3.textContent = producto.nombre;

      const precioP = document.createElement("p");
      precioP.textContent = precioTexto;

      infoDiv.appendChild(tituloH3);
      infoDiv.appendChild(precioP);

      const btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.className = "btn btn--danger btn-eliminar";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.addEventListener("click", () => {
        eliminarProductoPorId(producto.id);
      });

      itemLi.appendChild(infoDiv);
      itemLi.appendChild(btnEliminar);
      contenedorItems.appendChild(itemLi);
    });
  }

  if (ultimoIdAgregado !== null) {
    ultimoIdAgregado = null;
    setTimeout(() => {
      const resaltados = contenedorItems.querySelectorAll(".item-producto--nuevo");
      resaltados.forEach((el) => {
        el.classList.remove("item-producto--nuevo");
      });
    }, 900);
  }
}

function filtrarYRenderizar() {
  const termino = inputBuscar.value.trim().toLowerCase();

  if (termino === "") {
    renderizarProductos(productos);
  } else {
    const filtrados = productos.filter((item) =>
      item.nombre.toLowerCase().includes(termino)
    );
    renderizarProductos(filtrados);
  }
}

formProducto.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombreLimpio = inputNombre.value.trim();
  const precioNumero = Number(inputPrecio.value);

  if (nombreLimpio !== "" && !Number.isNaN(precioNumero) && precioNumero > 0) {
    const nuevoProducto = {
      id: obtenerSiguienteId(),
      nombre: nombreLimpio,
      precio: precioNumero
    };

    productos.push(nuevoProducto);
    ultimoIdAgregado = nuevoProducto.id;

    formProducto.reset();
    inputNombre.focus();

    filtrarYRenderizar();
    mostrarFeedback(`Agregaste "${nuevoProducto.nombre}" al simulador.`, "exito");
  } else {
    mostrarFeedback("Ingresá un nombre válido y un precio mayor a 0.", "error");
  }
});

inputBuscar.addEventListener("keyup", () => {
  filtrarYRenderizar();
});

renderizarProductos();