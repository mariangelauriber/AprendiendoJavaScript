let nombre = "Manuel";
console.log("Hola que tal " + nombre);

const velocidadTren = 60;
let nombreTren = "AVE";
nombreTren = "Renfe";
console.log("Vas en el tren " + nombreTren + " a " + velocidadTren + " Kilometros por hora");


let colorPrincipal = "Rosa";
colorPrincipal = "Verde";
let colorSecundario = "Azul"

if (colorPrincipal === "Rosa") {
    console.log("Tu color principal es Rosa");
} else if (colorPrincipal === "Verde") {
    console.log("Tu color principal es Verde");
} else {
    console.log("Tu color principal no lo identifico");
}


let edadManu = 22;

if (edadManu !== 22) {
    console.log("Eres mayor de 22");
} else {
    console.log("Tienes menos de 22");
}


let miNota = 0;
switch (miNota) {
    case 0:
    case 1:
    case 2:
    case 3:
    case 4:
        console.log("Tienes un suspenso");
        break;
    case 5:
        console.log("Tu nota es suficiente");
        break;
    case 6:
        console.log("Tu nota esta bien");
        break;
    case 7:
    case 8:
        console.log("Tienes un notable");
        break;
    default:
        console.log("No encuentro tu nota");
        break;
}
