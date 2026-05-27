// Juego del adivinador

// Generar número aleatorio entre 1 y 20
let numeroSecreto = Math.floor(Math.random() * 20) + 1;

let intento = 3;

while (intento !== numeroSecreto) {

    // Pedir número al usuario
    intento = parseInt(prompt("Adivine el número entre 1 y 20"));

    // Verificar intento
    if (intento < numeroSecreto) {

        console.log("El número secreto es mayor");

    } else if (intento > numeroSecreto) {

        console.log("El número secreto es menor");

    } else {

        console.log("¡Correcto! Adivinaste el número");

    }

}