const http = require("http");

const port = 8080;

const server = http.createServer((req, res) => {
    if (req.url === '/home'){
        res.writeHead(200, {"Content-Type": "text/html" }); //200 = OK
        res.end("<h1>Home Page</h1>");
    } 
    
    if (req.url === '/users'){
            const users = [
                {
                    name: 'Gustavo', 
                    age: 30,
                },
                {
                    name: 'Maria', 
                    age: 25,
                },
            ];
        res.writeHead(200, {"Content-Type": "application/Json" });
        res.end(JSON.stringify(users));

    }

});

server.listen(port, () => { console.log(`Servidor rodando na porta ${port}`); });