import { createServer } from 'http';
import { Server } from 'socket.io';
const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: '*'
  }
});
io.on('connection', socket => {
  console.warn('A user connected:', socket.id);
  socket.on('start_typing', () => {
    console.warn('User started typing:', socket.id);
    socket.broadcast.emit('user_typing', socket.id);
  });
  socket.on('stop_typing', () => {
    console.warn('User stopped typing');
    socket.broadcast.emit('user_stop_typing', socket.id);
  });
  socket.on('disconnect', () => {
    socket.broadcast.emit('user_stop_typing', socket.id);
  });
  socket.on("send_message", message => {
    console.warn('Received message:', message);

    // Broadcast the message to all connected clients
    io.emit("receive_message", message);
  });
});
httpServer.listen(5000, () => {
  console.warn('Socket server is running on port 5000');
});