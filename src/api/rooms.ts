import { API_URL } from '../lib/env';

export interface Room {
  id: number;
  name: string;
  short_id: string;
  is_public: boolean;
  max_users: number;
  online: number;
}

export interface Message {
  id: number;
  content: string;
  created_at: string;
  username: string;
  user_id: string;
}

export interface RoomData {
  room: Room;
  messages: Message[];
  online: number;
}

export async function getPublicRooms(): Promise<Room[]> {
  const response = await fetch(`${API_URL}/rooms`);
  const data = await response.json();
  if (!response.ok) throw data;
  return data;
}

export async function getRoomData(shortId: string, token: string): Promise<RoomData> {
  const response = await fetch(`${API_URL}/rooms/${shortId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data;
}

export async function createRoom(name: string, token: string): Promise<Room> {
  const response = await fetch(`${API_URL}/rooms`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name }),
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data;
}

export async function joinRoomByShortId(shortId: string, token: string): Promise<RoomData> {
  const response = await fetch(`${API_URL}/rooms/join/${shortId}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data;
}
