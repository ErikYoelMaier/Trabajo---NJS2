const http = require('http');
const fs = require('fs');

http.createServer((req, res) => {

    fs.readFile('index.html', (error, data) => {
        if (error) {
            res.writeHead(500);
            res.end("Error al cargar el archivo");
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.write(data);
            res.end();
        }
    });

}).listen(3000);

console.log("Servidor corriendo en http://localhost:3000");