//Ejercicio 5 – Tienda de productos
//Crea un programa que: simule la venta de productos. El usuario podrá registrar la compra
//de varios artículos hasta que decida no comprar más. Se debe calcular el total de la
//compra y aplicar un descuento del 10% si el valor supera los $100.000.

// =======================================================================

// Tienda de productos

let totalCompra = 0;
let continuar = true;

while (continuar) {

    // Pedir nombre y precio del producto
    let producto = prompt("Ingrese el nombre del producto");
    let precio = parseFloat(prompt("Ingrese el precio del producto"));

    // Sumar al total
    totalCompra = totalCompra + precio;

    console.log("Producto agregado: " + producto);
    console.log("Total actual: " + totalCompra);

    // Preguntar si desea seguir comprando
    let respuesta = prompt("¿Desea comprar otro producto? (si/no)");

    if (respuesta.toLowerCase() !== "si") {

        continuar = false;

    }

}

// Aplicar descuento
if (totalCompra > 100000) {

    let descuento = totalCompra * 0.10;
    let totalFinal = totalCompra - descuento;

    console.log("Se aplicó un descuento del 10%");
    console.log("Descuento: " + descuento);
    console.log("Total a pagar: " + totalFinal);

} else {

    console.log("Total a pagar: " + totalCompra);

}