const clima = require('./clima');
const calculo = require('./calculo');

// usar módulo clima
const datosClima = clima.obtenerClima();

console.log("Clima:");
console.log("Temperatura:", datosClima.temperatura);
console.log("Humedad:", datosClima.humedad);
console.log("Estado:", datosClima.estado);

// usar módulo cálculo
console.log("\nCálculos:");
console.log("Suma:", calculo.suma(5, 3));
console.log("Resta:", calculo.resta(8, 6));
console.log("Multiplicación:", calculo.multiplicacion(3, 11));
console.log("División:", calculo.division(30, 5));