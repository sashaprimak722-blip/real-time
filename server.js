const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

const messages = []; // временное хранилище

io.on('connection', (socket) => {
  console.log('Пользователь подключился:', socket.id);

  // Отправляем историю новому пользователю
  socket.emit('history', messages);

  socket.on('chat message', (data) => {
    const msg = {
      user: data.user,
      text: data.text,
      time: new Date().toLocaleTimeString()
    };
    messages.push(msg);
    if (messages.length > 100) messages.shift(); // лимит
    io.emit('chat message', msg);
  });

  socket.on('disconnect', () => {
    console.log('Пользователь отключился:', socket.id);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
