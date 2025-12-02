// server.js
//
/// Imports e Recursos
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

/// Configurações
const app = express();
const server = http.createServer(app);

// Adicione as opções de CORS se você pretende acessar de diferentes domínios (opcional, mas recomendado)
const io = socketIo(server, {
    cors: {
        origin: "*", // Permite acesso de qualquer origem, ideal para testes/desenvolvimento
        methods: ["GET", "POST"]
    }
});

/// Rotas do servidor
// Serve o arquivo HTML estático
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

/// Gerenciador Socket do Servidor
// Usaremos um objeto onde a chave é o nome da sala e o valor pode ser um objeto de metadados, como o criador.
let roomsList = {};  // AQUI ESTÁ A LISTA GLOBAL DE SALAS


io.on('connection', (socket) => {
    console.log('Novo usuário conectado (ID: ' + socket.id + ')');

    // Função auxiliar para emitir a lista atualizada de salas para TODOS os clientes
    const updateRoomsListForAll = () => {
        // Envia a lista de nomes das salas (as chaves do objeto roomsList)
        io.emit('update_room_list', Object.keys(roomsList));
    };
    
    // --- EVENTOS DE GERENCIAMENTO DE SALAS ---

    // 1. make_room: O cliente cria uma nova sala
    socket.on('make_room', (roomName) => {
        if (roomName && !roomsList[roomName]) {
            roomsList[roomName] = { creatorId: socket.id, createdAt: new Date() };
            
            // Adiciona o criador à sala
            socket.join(roomName);
            
            console.log(`Sala criada: ${roomName} por ${socket.id}`);
            socket.emit('room_created', roomName);
            
            // Notifica todos os clientes sobre a nova sala disponível
            updateRoomsListForAll();
        } else {
            socket.emit('room_error', `A sala ${roomName} já existe ou o nome é inválido.`);
        }
    });

    // 2. join_room: O cliente entra em uma sala existente
    socket.on('join_room', (roomName) => {
        if (roomsList[roomName]) {
            socket.join(roomName);
            console.log(`Usuário ${socket.id} entrou na sala: ${roomName}`);
            
            socket.emit('room_joined', roomName);
            // Envia notificação apenas para os membros da sala
            io.to(roomName).emit('chat_message', `[Sistema] ${socket.id} entrou.`);
        } else {
            socket.emit('room_error', `A sala ${roomName} não existe.`);
        }
    });

    // 3. out_room / leave_room: O cliente sai de uma sala
    socket.on('leave_room', (roomName) => {
        if (roomsList[roomName] && socket.rooms.has(roomName)) {
            socket.leave(roomName);
            console.log(`Usuário ${socket.id} saiu da sala: ${roomName}`);
            
            io.to(roomName).emit('chat_message', `[Sistema] ${socket.id} saiu.`);
            socket.emit('room_left', roomName);

            // Verificação de limpeza: Se a sala ficou vazia, podemos removê-la da lista global
            const clientsInRoom = io.sockets.adapter.rooms.get(roomName);
            if (!clientsInRoom || clientsInRoom.size === 0) {
                delete roomsList[roomName];
                console.log(`Sala ${roomName} fechada por estar vazia.`);
                // Atualiza a lista global para todos novamente
                updateRoomsListForAll();
            }
        }
    });

    // --- EVENTO PRINCIPAL DE CHAT (requer que o cliente informe a sala) ---

    socket.on('chat_message', (data) => {
        // Data deve conter { roomName: 'nome', message: 'minha mensagem' }
        if (data.roomName && data.message && socket.rooms.has(data.roomName)) {
            console.log(`[${data.roomName}] Mensagem: ${data.message}`);
            // Emite a mensagem APENAS para quem está na sala especificada
            io.to(data.roomName).emit('chat_message', `[${data.roomName}] ${socket.id.substring(0, 4)}: ${data.message}`); 
        } else {
            socket.emit('chat_error', 'Você não pode enviar mensagens para esta sala.');
        }
    });

    // --- DESCONEXÃO ---

    socket.on('disconnect', () => {
        console.log('Usuário desconectado (ID: ' + socket.id + ')');
        
        // Lógica para limpar salas se o criador sair e a sala ficar vazia
        // (A lógica de limpeza em leave_room já ajuda, mas essa é a garantia final)
        for (const roomName in roomsList) {
            const clientsInRoom = io.sockets.adapter.rooms.get(roomName);
            if (!clientsInRoom || clientsInRoom.size === 0) {
                delete roomsList[roomName];
            }
        }
        updateRoomsListForAll();
    });
    
    // Ao se conectar, envia a lista de salas existentes imediatamente
    updateRoomsListForAll();
});

/// Abre o servidor
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});
