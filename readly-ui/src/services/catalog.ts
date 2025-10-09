import api from './http';

export async function listCategories() {
  const { data } = await api.get('/categories');
  return data.items as Array<{ id: string; name: string }>;
}

export async function listAuthors() {
  const { data } = await api.get('/authors');
  return data.items as Array<{ id: string; name: string }>;
}

export async function listPublishers() {
  const { data } = await api.get('/publishers');
  return data.items as Array<{ id: string; name: string }>;
}

export async function listBooks(params: Record<string, string> = {}) {
  const { data } = await api.get('/books', { params });
  return data.items as Array<any>;
}

export async function getBook(id: string) {
  const { data } = await api.get(`/books/${id}`);
  return data as any;
}
