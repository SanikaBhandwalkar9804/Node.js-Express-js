const http = require('http');
http.createServer((request,responce)=>{
    // responce.writeHead(200, {'Content-Type': 'text/plain'});
    responce.end('Sanika Bhandwalkar\n');
}).listen(80);