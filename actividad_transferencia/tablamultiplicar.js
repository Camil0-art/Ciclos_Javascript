//Ejercicio 2 – Tabla de multiplicar personalizada
//Crea un programa que: dado un número ingresado por el usuario, muestre su tabla de
//multiplicar hasta el 12. El ciclo debe permitir repetir el proceso si el usuario desea
//consultar otra tabla.

//================================================================

// Tabla de multiplicar personalizada

let continuar = true;

while (continuar) {

    // Pedir número al usuario
    let numero = parseInt(prompt("Ingrese un número"));

    console.log("Tabla del " + numero);

    // Mostrar tabla hasta el 12
    for (let i = 1; i <= 12; i++) {

        console.log(numero + " x " + i + " = " + (numero * i));

    }

    // Preguntar si desea continuar
    let respuesta = prompt("¿Desea consultar otra tabla? (si/no)");

    if (respuesta.toLowerCase() !== "si") {
        continuar = false;
    }

}

console.log("Programa finalizado");