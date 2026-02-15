const { io } = require('socket.io-client');

const socket = io('http://localhost:80/chat', {
  transports: ['websocket'],
});

socket.on('connect', () => {
  console.log('✅ connected:', socket.id);
  socket.emit('chat', 'hello from node');
});

socket.on('pong', (data) => {
  console.log('📩 pong:', data);
});

socket.on('connect_error', (err) => {
  console.error('❌ connection error:', err.message);
});