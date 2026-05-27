//Ejercicio 1 – Números primos
//Crea un programa que: muestre todos los números primos entre 1 y 50. Utiliza ciclos y
//condicionales para verificar qué números cumplen la condición de ser primos.


//============================================================================


for (let numero = 2; numero <= 50; numero++) {

    let esPrimo = true;

    // Verificar si tiene divisores
    for (let i = 2; i < numero; i++) {

        if (numero % i === 0) {
            esPrimo = false;
        }

    }

    // Mostrar si es primo
    if (esPrimo) {
        console.log(numero);
    }

}
