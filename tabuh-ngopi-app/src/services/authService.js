
const API_BASE_URL = 'http://localhost:3000/api';
const TOKEN_KEY = 'tabuh_ngopi_owner_token';

export async function loginOwner(email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Login gagal.');
  }

  const token =
    result.token ||
    result.accessToken ||
    result.data?.token ||
    result.data?.accessToken;

  if (!token) {
    throw new Error('Token tidak ditemukan pada respons backend.');
  }

  localStorage.setItem(TOKEN_KEY, token);

  return token;
}

export function getOwnerToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function logoutOwner() {
  localStorage.removeItem(TOKEN_KEY);
}
