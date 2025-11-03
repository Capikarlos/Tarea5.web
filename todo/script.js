/*
1. Se obtienen referencias a los elementos del DOM.
*/
const entradaTarea = document.getElementById("tarea");
const botonTarea = document.getElementById("agregarTarea");
const listaTareas = document.getElementById("listaTareas");

/*
2. Esta función toma el texto del campo de entrada, crea un nuevo
   elemento de lista (<li>) con el texto y un botón de eliminar.
*/
function agregarElemento() {
    const textoTarea = entradaTarea.value;

    // Validar que el campo no esté vacío
    if (textoTarea.trim() === "") {
        alert("Por favor, escribe una tarea.");
        return; // Detiene la función si no hay texto
    }

    // Crear el elemento <li> (la tarea)
    const nuevaTarea = document.createElement("li");

    // Crear el <span> para el texto de la tarea
    // Usamos un <span> para que el clic de "completar" (Tarea 3)
    // sea independiente del clic de "eliminar".
    const spanTarea = document.createElement("span");
    spanTarea.textContent = textoTarea;
    
    // Crear el botón de eliminar (Tarea 4)
    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("delete-btn"); // Clase para el CSS y el listener

    // Añadir el span y el botón al <li>
    nuevaTarea.appendChild(spanTarea);
    nuevaTarea.appendChild(botonEliminar);

    // Añadir el <li> completo a la lista <ul>
    listaTareas.appendChild(nuevaTarea);

    // 5. Limpiar el campo de entrada después de agregar la tarea
    entradaTarea.value = "";
}

/* Se agrega un listener para el botón "Añadir tarea"
*/
botonTarea.addEventListener("click", agregarElemento);

/*
BONUS: Permitir agregar tarea presionando la tecla "Enter"
*/
entradaTarea.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        agregarElemento();
    }
});


/*
3 y 4. Agregamos un solo listener a la lista <ul> (delegación de eventos)
   Esto es más eficiente que añadir un listener a cada <li>.
*/
listaTareas.addEventListener("click", function(event) {
    const elementoClicado = event.target; // Obtiene el elemento exacto donde se hizo clic

    // 3. Marcar como completada (si se hizo clic en el <span> del texto)
    if (elementoClicado.tagName === "SPAN") {
        // classList.toggle añade la clase si no la tiene, o la quita si ya la tiene.
        // El estilo .completada está en el CSS.
        elementoClicado.parentElement.classList.toggle("completada");
    }

    // 4. Eliminar tarea (si se hizo clic en un botón con la clase "delete-btn")
    if (elementoClicado.classList.contains("delete-btn")) {
        // Sube al elemento padre (el <li>) y lo elimina del DOM.
        elementoClicado.parentElement.remove();
    }
});