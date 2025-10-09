import api from './http';

export async function getCart() {
  const { data } = await api.get('/cart');
  return data.items as Array<any>;
}

export async function addToCart(bookId: string, quantity: number) {
  const { data } = await api.post('/cart', { bookId, quantity });
  return data;
}

export async function updateCartItem(id: string, quantity: number) {
  const { data } = await api.put(`/cart/${id}`, { quantity });
  return data;
}

export async function removeCartItem(id: string) {
  const { data } = await api.delete(`/cart/${id}`);
  return data;
}
