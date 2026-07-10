// Obtener los elementos del HTML

let valor = document.getElementById("valor");
let origen = document.getElementById("origen");
let destino = document.getElementById("destino");
let boton = document.getElementById("convertir");
let resultado = document.getElementById("resultado");


// Revisar si ya se llenaron los campos
function revisarCampos(){

    if(valor.value != "" && origen.value != "" && destino.value != ""){

        boton.disabled = false;

    }else{

        boton.disabled = true;

    }

}

// Cada vez que el usuario escriba o cambie un dato
valor.addEventListener("input", revisarCampos);

origen.addEventListener("change", revisarCampos);

destino.addEventListener("change", revisarCampos);


// Cuando se haga clic en convertir
boton.addEventListener("click", function(){

    let numero = Number(valor.value);

    let respuesta = 0;

    // Celsius
    if(origen.value == "C" && destino.value == "F"){

        respuesta = (numero * 9/5) + 32;

    }

    else if(origen.value == "C" && destino.value == "K"){

        respuesta = numero + 273.15;

    }

    // Fahrenheit
    else if(origen.value == "F" && destino.value == "C"){

        respuesta = (numero - 32) * 5/9;

    }

    else if(origen.value == "F" && destino.value == "K"){

        respuesta = ((numero - 32) * 5/9) + 273.15;

    }

    // Kelvin
    else if(origen.value == "K" && destino.value == "C"){

        respuesta = numero - 273.15;

    }

    else if(origen.value == "K" && destino.value == "F"){

        respuesta = ((numero - 273.15) * 9/5) + 32;

    }

    // Si es la misma unidad
    else{

        respuesta = numero;

    }

    resultado.innerHTML = "Resultado: " + respuesta.toFixed(2);

});