/**Ejercicio 1 
for (let paso = 0; paso <5; paso++){
  console.log("Dando el paso número:" + paso);
}
*/

/**Ejercicio 2
let nivelAgua = 4;
while (nivelAgua <=3) {
    console.log("Llenando tanque...")
    nivelAgua++;
}
    */

/**Ejercicio 3
let bateria = 0 
do {
    console.log ("Encendiendo pantalla...");
    bateria++;
} while (bateria < 0);
*/


/**Ejercicio 4
for (let i = 0; i < 5; i++){
    if (i===2) continue; 
    if (i===5) break;
    console.log(i);
}
*/

/**Ejercicio 5
// Declaración
function saludar (nombre) {
return 'Hola,' + nombre;
}
//Invocación
let mensaje = saludar (" Manu");
console.log(mensaje)+
*/

/**Ejercicio 6
const sumar = (a,b) => a + b;
console.log(sumar(1,2))
*/


/**Ejercicio 7
let global = 'Mundo';
if (true) {
    let local = 'Hola';
    console.log (local + ' ' + global);
}
*/


/**Ejercicio 8
const stack = ['HTML','CSS','JS'];
console.log(stack[3]);
console.log(stack.length);
*/

/**Ejercicio 9
const frutas = ['Manzana', 'Pera','Uva'];
for (let fruta of frutas) {
    console.log(fruta);
}
*/

/**Ejercicio 10
const frutas = ['Manzana', 'Pera','Uva'];
    console.log(frutas);
*/


/**Ejercicio 11
const notas = [3,5,7,9]
console.log(notas.filter (nota => nota >= 8));
*/


/**Ejercicio 12
// Calculadora de media: dado un array de notas, calcular la media.
const listaDeNotas = [5, 10, 3, 7, 3, 8];

function calcularMedia() {
    let sumaTotal = 0;
    for (let index = 0; index < listaDeNotas.length; index++) {
        sumaTotal += listaDeNotas[index];
    }
    let resultadoMedia = sumaTotal / listaDeNotas.length;
    return resultadoMedia;
}

calcularMedia();
console.log(calcularMedia());
*/

/**Ejercicio 13
let nota = 2; 
console.log("La nota es " + 11  2);
*/

/**Ejercicio 15
const listaNotas = [3,1,8,6,5,9,3];
const list = listaNotas.filter (nota => nota >= 5);
console.log(list);
*/


/**Ejercicio 16
const listaNotas = [3,1,8,6,5,9,3];
for (nota of listaNotas) {
    if (nota >= 5) {
        console.log(nota);
    }   
}
*/

/**Ejercicio 17
const listadeNotas = [3, 6, 4, 9, 7, 4, 11];
let notaMax = 0;

for (nota of listadeNotas) {
    if (nota >= notaMax) {
        notaMax = nota;
    }
}
console.log(notaMax);
*/



/**/ TODO: Lista de la compra: crear funciones para añadir, quitar, y mostrar productos.*/

const listaCompra = ["Manzana", "Uva", "Aguacate", "Platano"];
function mostrar() {
    for (articulo of listaCompra) {
        console.log(articulo);
    }
}

function añadir(articulo) {
    listaCompra.push(articulo);
}

function quitar(articulo) {
    let index = listaCompra.indexOf(articulo);
    if (index === -1) {
        console.log("404 Articulo no encontrado")
        return;
    } else {
        console.log(index)
        listaCompra.splice(index, 1);
    }

};

quitar("Uva");
añadir("")
mostrar();