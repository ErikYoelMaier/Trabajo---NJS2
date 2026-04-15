const http = require('http');
const fs = require('fs');
const menu = require('./menu');

http.createServer((req, res) => {

    let archivo = 'index.html';

    if (req.url == '/pagina1') archivo = 'pagina1.html';
    if (req.url == '/pagina2') archivo = 'pagina2.html';
    if (req.url == '/pagina3') archivo = 'pagina3.html';
    if (req.url == '/pagina4') archivo = 'pagina4.html';
    if (req.url == '/pagina5') archivo = 'pagina5.html';

    fs.readFile(archivo, (error, data) => {
        if (error) {
            res.writeHead(404);
            res.end("Error");
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });

            res.write(menu.menu()); // menú
            res.write(data);

            res.end();
        }
    });

}).listen(3001);

console.log("Servidor en http://localhost:3001");