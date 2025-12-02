// server.js
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
// Adicione as opções de CORS se você pretende acessar de diferentes domínios (opcional, mas recomendado)
const io = socketIo(server, {
    cors: {
        origin: "*", // Permite acesso de qualquer origem, ideal para testes/desenvolvimento
        methods: ["GET", "POST"]
    }
});

// Serve o arquivo HTML estático
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
    console.log('Novo usuário conectado');

    socket.on('chat message', (msg) => {
        console.log('Mensagem:', msg);
        io.emit('chat message', msg); // Emite para todos os clientes
    });

    socket.on('disconnect', () => {
        console.log('Usuário desconectado');
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});
