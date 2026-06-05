import http from 'node:http';
import { WebSocketServer } from "ws";
import fs from 'node:fs';
import path from 'node:path';


const PORT = process.env.PORT || 3000;

const httpServer = http.createServer(async (req, res)=>{
    const indexFile = await fs.promises.readFile(path.resolve('./index.html'), 'utf-8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(indexFile);
});

const wsServer = new WebSocketServer({ server: httpServer });

wsServer.on("connection", (socket)=>{
    console.log("A new client has connected");

    socket.on("message", (message)=>{
        console.log(`Received message: ${message.toString()}`);
        socket.send(`Hello from the server!`);
    });
});

httpServer.listen(PORT, ()=>{
    console.log(`Server is running on port http://localhost:${PORT}`);
});

