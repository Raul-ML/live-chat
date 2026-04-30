import { useEffect, useRef, useState } from "react";
import { Socket } from "socket.io-client";
import { createSocket } from "../lib/socket";

type Message = {
  id: string;
  userId: string;
  username: string;
  content: string;
  createdAt: string;
};

export function useChatRoom(roomId: string, token: string) {
  const socketRef = useRef<Socket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    if (!roomId || !token) return;

    const socket = createSocket(token);
    socketRef.current = socket;

    socket.connect();

    socket.emit("room:join", roomId);

    socket.on("message:new", (message: Message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.emit("room:leave", roomId);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [roomId, token]);

  function sendMessage(content: string) {
    socketRef.current?.emit("message:send", {
      roomId,
      content,
    });
  }

  return {
    messages,
    sendMessage,
  };
}
