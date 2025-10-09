import api from './http';

export function setAuthToken(token: string) {
  localStorage.setItem('token', token);
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

export function clearAuthToken() {
  localStorage.removeItem('token');
  delete api.defaults.headers.common['Authorization'];
}

export async function login(email: string, password: string) {
  const { data } = await api.post('/auth/login', { email, password });
  setAuthToken(data.token);
  return data.user;
}

export async function register(name: string, email: string, password: string) {
  const { data } = await api.post('/auth/register', { name, email, password });
  setAuthToken(data.token);
  return data.user;
}

export async function getMe() {
  const { data } = await api.get('/auth/me');
  return data.user;
}
