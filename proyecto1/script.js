// Obtener los elementos del HTML

let dia = document.getElementById("dia");
let mes = document.getElementById("mes");
let anio = document.getElementById("anio");
let boton = document.getElementById("calcular");
let resultado = document.getElementById("resultado");


// ================================
// Llenar los días
// ================================

for(let i = 1; i <= 31; i++){

    dia.innerHTML += `<option value="${i}">${i}</option>`;

}


// ================================
// Llenar los meses
// ================================

for(let i = 1; i <= 12; i++){

    mes.innerHTML += `<option value="${i}">${i}</option>`;

}


// ================================
// Llenar los años
// ================================

for(let i = 1950; i <= 2026; i++){

    anio.innerHTML += `<option value="${i}">${i}</option>`;

}


// ================================
// Cuando se presione el botón
// ================================

boton.addEventListener("click", function(){


    // Fecha actual
    let hoy = new Date();

    let anioActual = hoy.getFullYear();
    let mesActual = hoy.getMonth() + 1;

    // Datos del usuario
    let anioNacimiento = Number(anio.value);
    let mesNacimiento = Number(mes.value);

    // Calcular años
    let edad = anioActual - anioNacimiento;

    // Calcular meses
    let meses = mesActual - mesNacimiento;

    // Si los meses son negativos
    if(meses < 0){

        edad--;

        meses = meses + 12;

    }

    // Mostrar resultado

    resultado.innerHTML =
    "Tienes " + edad + " años y " + meses + " meses.";

});