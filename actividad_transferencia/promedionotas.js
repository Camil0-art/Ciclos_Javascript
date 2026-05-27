//Ejercicio 4 – Promedio de notas
//Crea un programa que: lea las notas de 5 estudiantes. Calcula el promedio de cada uno y
//determina, mediante condicionales, si aprueba (nota ≥ 3.0) o reprueba. Usa ciclos para
//ingresar los datos de manera ordenada.


// ===================================================================

// Promedio de notas de 5 estudiantes

for (let estudiante = 1; estudiante <= 5; estudiante++) {

    console.log("Estudiante #" + estudiante);

    // Ingresar 3 notas
    let nota1 = parseFloat(prompt("Ingrese la nota 1"));
    let nota2 = parseFloat(prompt("Ingrese la nota 2"));
    let nota3 = parseFloat(prompt("Ingrese la nota 3"));

    // Calcular promedio
    let promedio = (nota1 + nota2 + nota3) / 3;

    console.log("Promedio: " + promedio.toFixed(2));

    // Verificar si aprueba o reprueba
    if (promedio >= 3.0) {

        console.log("Aprueba");

    } else {

        console.log("Reprueba");

    }

    console.log("---------------------");

}