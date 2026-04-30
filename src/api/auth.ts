import { API_URL } from '../lib/env';

export async function login(email: string, password: string) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data as { token: string; user: { id: string; username: string; email: string } };
}

export async function register(username: string, email: string, password: string) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data as { token: string; user: { id: string; username: string; email: string } };
}

export async function checkUsername(username: string) {
  const response = await fetch(`${API_URL}/auth/username`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username }),
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data as { exists: boolean };
}
