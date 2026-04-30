import { useEffect, useRef, useState } from 'react';
import { createSocket } from '../lib/socket';
import type { Message } from '../api/rooms';

interface UseChatSocketProps {
  shortId: string;
  roomId: number;
  token: string;
  initialMessages: Message[];
  enabled: boolean;
}

export function useChatSocket({ shortId, roomId, token, initialMessages, enabled }: UseChatSocketProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const [isFull, setIsFull] = useState(false);
  const socketRef = useRef(createSocket(token));

  useEffect(() => {
    if (!enabled) return;

    setMessages(initialMessages);

    const socket = socketRef.current;
    socket.connect();
    socket.emit('room:join', { shortId, roomId });

    socket.on('message:new', (message: Message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on('room:users', (users: string[]) => {
      setOnlineUsers(users);
    });

    socket.on('room:full', () => {
      setIsFull(true);
    });

    return () => {
      socket.emit('room:leave');
      socket.disconnect();
    };
  }, [shortId, roomId, token, enabled]);

  function sendMessage(content: string) {
    socketRef.current.emit('message:send', { content });
  }

  return { messages, onlineUsers, sendMessage, isFull };
}
