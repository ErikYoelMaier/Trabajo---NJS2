const url = require('url');

// URL de ejemplo
const direccion = 'http://localhost:3000/pagina1?nombre=erik&edad=17';

// parsear la URL
const datos = url.parse(direccion, true);

// mostrar datos
console.log("Host:", datos.host);
console.log("Path:", datos.pathname);
console.log("Parámetros:", datos.query);