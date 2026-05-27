//Ejercicio 3 – Cajero automático
//Crea un programa que: simule un cajero automático. El usuario inicia con un saldo
//definido en una variable constante. Podrá retirar dinero varias veces mientras tenga
//fondos suficientes. Si intenta retirar más de lo que tiene, debe aparecer un mensaje de
//error y no permitir la transacción.

//========================================================================

// Cajero automático

const saldoInicial = 1000;
let saldo = saldoInicial;

let continuar = true;

while (continuar) {

    console.log("Saldo actual: " + saldo);

    // retirar dinero
    let retiro = parseFloat(prompt("¿Cuánto dinero desea retirar?"));

    // Verificacion saldo
    if (retiro <= saldo) {

        saldo = saldo - retiro;

        console.log("Retiro exitoso");
        console.log("Nuevo saldo: " + saldo);

    } else {

        console.log("Error: fondos insuficientes");

    }

    // Pregunta para continuar
    let respuesta = prompt("¿Desea realizar otro retiro? (si/no)");

    if (respuesta.toLowerCase() !== "si") {

        continuar = false;

    }

}

console.log("Gracias por usar el cajero");