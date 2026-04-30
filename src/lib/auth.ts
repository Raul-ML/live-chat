interface TokenPayload {
  id: string;
  username: string;
  email: string;
  exp: number;
}

export function decodeToken(token: string): TokenPayload | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload as TokenPayload;
  } catch {
    return null;
  }
}

export function isTokenValid(token: string | null): boolean {
  if (!token) return false;
  const payload = decodeToken(token);
  if (!payload) return false;
  return payload.exp * 1000 > Date.now();
}

export function getToken(): string | null {
  return localStorage.getItem('token');
}

export function saveSession(token: string, username: string) {
  localStorage.setItem('token', token);
  localStorage.setItem('username', username);
}

export function clearSession() {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
}
