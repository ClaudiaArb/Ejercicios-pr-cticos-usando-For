// 1 * Solicita un número al usuario y muestra su tabla de multiplicar del 1 al 10


import readline from 'readline'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// rl.question('Ingresa un número para ver su tabla de multiplicar: ', (numero) => {
//     numero = parseInt(numero);
//     console.log("Tabla de multiplicar del " + numero + ":");
//     for (let i = 1; i <= 10; i++) {
//         console.log(numero + " x " + i + " = " + (numero * i));
//     }



// });



// // 2 *Mostrar solo números impares entre 1 y 50
//  console.log("Números impares del 1 al 50:");
//     for (let i = 1; i <= 50; i++) {
//         if (i % 2 !== 0) {
//             console.log(i);
//         }
//     }



// // 3 *Mostrar una secuencia de números del 10 al 100 aumentando de 10 en 10
//   console.log("Secuencia del 10 al 100");
//     for (let i = 10; i <= 100; i += 10) {
//         console.log(i);
//     }



// 4 *Pide al usuario que ingrese 3 nombres separados por espacio. Usa for para mostrarlos uno por uno.
 rl.question('Ingresa 3 nombres separados por espacio: ', (entrada) => {
        let nombres = entrada.split(" ");
        console.log("Nombres ingresados:");
        for (let i = 0; i < nombres.length; i++) {
            console.log(nombres[i]);
        }
        rl.close();
    });


