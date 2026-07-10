// Arreglo donde se guardan las tareas
let tareas = [];

// Obtener elementos del HTML
let caja = document.getElementById("tarea");

let boton = document.getElementById("agregar");

let lista = document.getElementById("lista");


// Agregar tarea
boton.addEventListener("click", function(){

    if(caja.value == ""){

        alert("Escribe una tarea");

        return;

    }

    // Guardar la tarea en el arreglo
    tareas.push({

        descripcion: caja.value,

        completada: false

    });

    // Limpiar la caja
    caja.value = "";

    // Actualizar la lista
    renderizarTareas();

});


// Función para mostrar las tareas
function renderizarTareas(){

    // Limpiar la lista
    lista.innerHTML = "";

    // Ordenar: pendientes primero
    tareas.sort(function(a,b){

        return a.completada - b.completada;

    });

    // Recorrer el arreglo
    tareas.forEach(function(tarea,indice){

        let div = document.createElement("div");

        div.className = "tarea";

        let texto = document.createElement("span");

        texto.innerHTML = tarea.descripcion;

        // Si está completada
        if(tarea.completada){

            texto.classList.add("completada");

        }

        // Checkbox
        let check = document.createElement("input");

        check.type = "checkbox";

        check.checked = tarea.completada;

        check.addEventListener("change",function(){

            tarea.completada = check.checked;

            renderizarTareas();

        });

        // Botón eliminar
        let eliminar = document.createElement("button");

        eliminar.innerHTML = "Eliminar";

        eliminar.addEventListener("click",function(){

            tareas.splice(indice,1);

            renderizarTareas();

        });

        div.appendChild(check);

        div.appendChild(texto);

        div.appendChild(eliminar);

        lista.appendChild(div);

    });

}