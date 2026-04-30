import { API_URL } from '../lib/env';

async function parseJson(response: Response) {
  try {
    return await response.json();
  } catch {
    throw { message: 'Error de conexión con el servidor' };
  }
}

export async function login(email: string, password: string) {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    throw { message: 'No se pudo conectar con el servidor' };
  }
  const data = await parseJson(response);
  if (!response.ok) throw data;
  return data as { token: string; user: { id: string; username: string; email: string } };
}

export async function register(username: string, email: string, password: string) {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
    });
  } catch {
    throw { message: 'No se pudo conectar con el servidor' };
  }
  const data = await parseJson(response);
  if (!response.ok) throw data;
  return data as { token: string; user: { id: string; username: string; email: string } };
}

export async function checkUsername(username: string) {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/auth/username`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username }),
    });
  } catch {
    throw { message: 'No se pudo conectar con el servidor' };
  }
  const data = await parseJson(response);
  if (!response.ok) throw data;
  return data as { exists: boolean };
}
