import { useEffect, useState } from 'react';
import { createSocket } from '../lib/socket';
import type { Room } from '../api/rooms';

export function useLobbySocket(token: string): Room[] {
  const [rooms, setRooms] = useState<Room[]>([]);

  useEffect(() => {
    const socket = createSocket(token);
    socket.connect();

    socket.on('connect', () => {
      socket.emit('lobby:join');
    });

    socket.on('lobby:rooms', (updated: Room[]) => {
      setRooms(updated);
    });

    return () => {
      socket.emit('lobby:leave');
      socket.disconnect();
    };
  }, [token]);

  return rooms;
}
