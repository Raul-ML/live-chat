import { API_URL } from '../lib/env';

async function parseJson(response: Response) {
  try {
    return await response.json();
  } catch {
    throw { message: 'Error de conexión con el servidor' };
  }
}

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
  let response: Response;
  try {
    response = await fetch(`${API_URL}/rooms`);
  } catch {
    throw { message: 'No se pudo conectar con el servidor' };
  }
  const data = await parseJson(response);
  if (!response.ok) throw data;
  return data;
}

export async function getRoomData(shortId: string, token: string): Promise<RoomData> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/rooms/${shortId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    throw { message: 'No se pudo conectar con el servidor' };
  }
  const data = await parseJson(response);
  if (!response.ok) throw data;
  return data;
}

export async function createRoom(name: string, token: string): Promise<Room> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/rooms`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name }),
    });
  } catch {
    throw { message: 'No se pudo conectar con el servidor' };
  }
  const data = await parseJson(response);
  if (!response.ok) throw data;
  return data;
}

export async function joinRoomByShortId(shortId: string, token: string): Promise<RoomData> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/rooms/join/${shortId}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    throw { message: 'No se pudo conectar con el servidor' };
  }
  const data = await parseJson(response);
  if (!response.ok) throw data;
  return data;
}
