import { createServer } from 'http';
import { Server } from 'socket.io';
const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
   origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000'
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
  socket.on("send_message", (payload, acknowledge) => {
    const text = typeof payload === 'string'
      ? payload.trim()
      : typeof payload?.text === 'string'
        ? payload.text.trim()
        : '';
    if (!text) {
      acknowledge?.({ ok: false, error: 'Message cannot be empty.' });
      return;
    }

    const message = {
      id: payload && typeof payload === 'object' && typeof payload.id === 'string'
        ? payload.id
        : `${Date.now()}-${socket.id}`,
      text,
      senderId: socket.id,
    };
    io.emit("receive_message", message);
    acknowledge?.({ ok: true, message });
  });
});
const port = Number(process.env.PORT || process.env.CHAT_PORT || 5000);
httpServer.listen(port, '0.0.0.0', () => {
  console.warn(`Socket server is running on port ${port}`);
});