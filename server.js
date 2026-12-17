const http = require('http');

const server = http.createServer((req, res) => {

    res.writeHead(200, {'Content-Type': 'text/plain'});

    res.end('Hello World! Welcome to Node.js\nName:G.Himavarsha\nRoll no: 24WH1A0569');

});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
            
            

 