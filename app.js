const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Hola Mundo - Docker</title>
      <style>
        body { font-family: Arial, sans-serif; background: #79092a; color: #fff;
               display: flex; justify-content: center; align-items: center;
               height: 100vh; margin: 0; text-align: center; }
        h1 { font-size: 3rem; margin-bottom: 0.5rem; }
      </style>
    </head>
    <body>
      <div>
        <h1>¡Hola Mundo desde Docker! 🐳</h1>
        <p>Práctica DevOps - Perla Matos - ITLA</p>
      </div>
    </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
