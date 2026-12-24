'use client';

import React, { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
const Chat = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);
  const [typingUsers, setTypingUsers] = useState([]);
  const isTypingRef = useRef(false);
  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);
    newSocket.on('connect', () => {});
    newSocket.on('receive_message', message => {
      setMessages(prev => [...prev, message]);
    });

    // Receive typing event
    newSocket.on('user_typing', user => {
      setTypingUsers(prev => prev.includes(user) ? prev : [...prev, user]);
    });

    // Receive stop typing event
    newSocket.on('user_stop_typing', user => {
      setTypingUsers(prev => prev.filter(id => id !== user));
    });
    return () => {
      newSocket.disconnect();
    };
  }, []);
  const handleSendMessage = () => {
    if (message.trim() && socket) {
      socket.emit('send_message', message);
      socket.emit('stop_typing');
      isTypingRef.current = false;
      setMessage('');
    }
  };
  const handleTyping = isTyping => {
    if (!socket || isTypingRef.current === isTyping) return;
    isTypingRef.current = isTyping;
    if (isTyping) {
      socket.emit('start_typing');
    } else {
      socket.emit('stop_typing');
    }
  };
  return <div>
      <h1>Chat App -</h1>

      <span>
        {typingUsers.length > 0 ? typingUsers.length === 1 ? '1 user is typing...' : `${typingUsers.length} users are typing...` : ''}
      </span>

      <input type="text" value={message} onChange={e => {
      setMessage(e.target.value);
      handleTyping(e.target.value.trim().length > 0);
    }} placeholder="Enter message" onKeyDown={e => {
      if (e.key === 'Enter') {
        handleSendMessage();
      }
    }} />

      <button onClick={handleSendMessage}>
        Send
      </button>

      <h2>Messages</h2>

      {messages.map((msg, index) => <p key={index}>{msg}</p>)}
    </div>;
};
export default Chat;