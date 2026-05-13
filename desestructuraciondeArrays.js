const coordenadas = [10, 25, -4, 88];
const [x, y, , z] = coordenadas; // lo omite en el console log pero lo guarda en el espacio *//

console.log(x);
console.log(y);
console.log(z); 



// lo omite en el console log pero lo guarda en el espacio *//
const usuario = { id: 42, nick: 'Maverick', rol: 'Profe' };
const {
    id,
    nick: nombreUsuario, 
    rol = 'Estudiante'
} = usuario;
console.log (rol);

const equipoA = ['Ana', 'Juan'];
//Clonacion inmutable y expansion*//

const equipoCompleto = [...equipoA, 'Carlos', 'Maria'];
 console.log (equipoCompleto); 
 //Resultado: ['Ana', 'Juan', 'Carlos', 'Maria']*//


 const clasificacion = ['Manu', 'Pele', 'Pame', 'Isa', 'Migue']
 const [ganador, segundo, ...restoCompetidores]
 = clasificacion;
 
 function registrar (evento, ...asistentes) {}//'asistentes' es ahora un array real *//
console.log(restoCompetidores); 




function registrarUsuario({ email, password, ...datosExtra }) {

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValido) throw new Error('Email inválido');

  const registroDB = {
    email,
    password: hash(password),
    ...datosExtra,
    fechaCreacion: new Date()
  };

  return guardarDB(registroDB);
} 
