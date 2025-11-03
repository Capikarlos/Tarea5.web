// Referencias a los nuevos elementos del HTML
const botonAjax = document.getElementById("cargarTareaAjax");
const divResultado = document.getElementById("resultadoAjax");

// Añadir el listener al nuevo botón
botonAjax.addEventListener("click", obtenerTarea);

function obtenerTarea() {
    // 1. Mostrar un mensaje de carga
    divResultado.innerHTML = "<p>Cargando...</p>";

    // Generar un ID aleatorio (del 1 al 100) para la tarea
    const idTareaAleatoria = Math.floor(Math.random() * 100) + 1;

    // 2. Iniciar la solicitud AJAX con fetch()
    // Esta es la URL de la API pública
    fetch(`https://jsonplaceholder.typicode.com/todos/${idTareaAleatoria}`)
        .then(response => {
            // 3. Cuando el servidor responde, primero verificamos si la respuesta fue exitosa
            if (!response.ok) {
                // Si la respuesta no es 200 (OK), lanzamos un error
                throw new Error("Error en la red: " + response.statusText);
            }
            // 4. La respuesta inicial es solo la 'cáscara' HTTP.
            // Usamos .json() para convertir el cuerpo de la respuesta a un objeto JavaScript.
            // Esto también es asíncrono, por lo que devuelve otra promesa.
            return response.json();
        })
        .then(data => {
            // 5. ¡Éxito! 'data' es ahora un objeto JavaScript con la tarea.
            // Lo mostramos en nuestro <div>
            console.log(data); // Puedes ver el objeto completo en la consola
            
            // Creamos HTML para mostrar los datos
            divResultado.innerHTML = `
                <h3>${data.title}</h3>
                <p><strong>ID de Usuario:</strong> ${data.userId}</p>
                <p><strong>ID de Tarea:</strong> ${data.id}</p>
                <p><strong>Completada:</strong> ${data.completed ? 'Sí' : 'No'}</p>
            `;
        })
        .catch(error => {
            // 6. Si algo falló (la red, la API, o nuestro código), se captura aquí.
            console.error("Hubo un error al obtener la tarea:", error);
            divResultado.innerHTML = `<p style="color: red;">Error al cargar la tarea: ${error.message}</p>`;
        });
}