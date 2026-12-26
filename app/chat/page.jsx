'use client';

import React, { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Chat = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [connectionState, setConnectionState] = useState('connecting');
  const [sendError, setSendError] = useState('');
  const [sending, setSending] = useState(false);
  const socketRef = useRef(null);
  const [typingUsers, setTypingUsers] = useState([]);
  const isTypingRef = useRef(false);
  useEffect(() => {
    const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000');
    socketRef.current = newSocket;
    newSocket.on('connect', () => {
      setConnectionState('connected');
      setSendError('');
    });
    newSocket.on('disconnect', () => {
      setConnectionState('disconnected');
    });
    newSocket.on('connect_error', () => {
      setConnectionState('disconnected');
    });
    newSocket.on('receive_message', incoming => {
      const received = typeof incoming === 'string'
        ? { id: `legacy-${Date.now()}-${Math.random()}`, text: incoming, senderId: null }
        : { ...incoming, isOwn: incoming?.senderId === newSocket.id };
      if (!received || typeof received.text !== 'string') return;
      setMessages(previous => {
        const existingIndex = previous.findIndex(item => item.id === received.id);
        if (existingIndex === -1) return [...previous, { ...received, delivery: 'sent' }];
        return previous.map((item, index) => index === existingIndex
          ? { ...item, ...received, delivery: 'sent' }
          : item);
      });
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
      if (socketRef.current === newSocket) {
        socketRef.current = null;
      }
      newSocket.disconnect();
    };
  }, []);
  const handleSendMessage = () => {
    const socket = socketRef.current;
    const text = message.trim();
    if (!text || sending) return;
    if (!socket?.connected) {
      setSendError('Chat is reconnecting. Your message is still in the box.');
      return;
    }

    const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    setSending(true);
    setSendError('');
    socket.timeout(5000).emit('send_message', { id, text }, (error, response) => {
      setSending(false);
      if (error || !response?.ok || !response.message) {
        setSendError('Message could not be sent. Your text is still in the box; try again.');
        return;
      }

      const sentMessage = response.message;
      setMessages(previous => {
        const existingIndex = previous.findIndex(item => item.id === sentMessage.id);
        if (existingIndex === -1) return [...previous, { ...sentMessage, isOwn: true, delivery: 'sent' }];
        return previous.map((item, index) => index === existingIndex
          ? { ...item, ...sentMessage, isOwn: true, delivery: 'sent' }
          : item);
      });
      setMessage(current => current === text ? '' : current);
      setSendError('');
      socket.emit('stop_typing');
      isTypingRef.current = false;
    });
  };
  const handleTyping = isTyping => {
    const socket = socketRef.current;
    if (!socket || isTypingRef.current === isTyping) return;
    isTypingRef.current = isTyping;
    if (isTyping) {
      socket.emit('start_typing');
    } else {
      socket.emit('stop_typing');
    }
  };
  return <>
    <Navbar active="/chat" />
    <main className="page"><section className="page-section" style={{paddingTop:'32px'}}>
      <div className="container">
        <div className="chat-layout">
          <aside className="chat-sidebar">
            <p className="eyebrow">Community</p>
            <div className="channel active"><span>#</span> general</div>
            <div className="channel"><span>#</span> opportunities</div>
            <div className="channel"><span>#</span> product</div>
          </aside>
          <section className="chat-main">
            <header className="chat-header">
              <div><strong># general</strong><div style={{fontSize:'12px',color:'var(--muted-foreground)',marginTop:'4px'}}>Team conversation</div></div>
              <span className={`chat-connection ${connectionState}`} role="status">
                <span className="status-dot" aria-hidden="true" />
                {connectionState === 'connected' ? 'Connected' : connectionState === 'connecting' ? 'Connecting…' : 'Reconnecting…'}
              </span>
            </header>
            <div className="chat-body" aria-live="polite">
              {messages.length === 0 && <div style={{color:'var(--muted-foreground)',maxWidth:'420px'}}><h2 style={{color:'var(--ink)',margin:'0 0 8px'}}>Start the conversation</h2><p>Share an update, ask a question or introduce yourself.</p></div>}
              {messages.map(msg => (
                <article className={`chat-message ${msg.isOwn ? 'own' : ''}`} key={msg.id}>
                  <div className="chat-message-author">{msg.isOwn ? 'You' : 'Community member'}</div>
                  <p>{msg.text}</p>
                </article>
              ))}
            </div>
            <div>
              <div style={{minHeight:'22px',padding:'0 16px',fontSize:'12px',color:'var(--muted-foreground)'}}>{typingUsers.length > 0 ? `${typingUsers.length === 1 ? '1 user' : `${typingUsers.length} users`} is typing...` : ''}</div>
              <div className="chat-compose">
                <label htmlFor="chat-message" style={{position:'absolute',width:'1px',height:'1px',overflow:'hidden'}}>Message</label>
                <Input id="chat-message" type="text" value={message} onChange={e => {setMessage(e.target.value);handleTyping(e.target.value.trim().length > 0);}} onKeyDown={e => {if(e.key === 'Enter') handleSendMessage();}} placeholder="Write a message" />
                <Button onClick={handleSendMessage} disabled={!message.trim() || sending}>{sending ? 'Sending…' : 'Send'}</Button>
              </div>
              {sendError && <p className="chat-error" role="alert">{sendError}</p>}
            </div>
          </section>
        </div>
      </div>
    </section></main>
  </>;
};
export default Chat;