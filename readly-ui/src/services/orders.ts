import api from './http';

export async function listOrders() {
  const { data } = await api.get('/orders');
  return data.items as Array<any>;
}

export async function createOrder() {
  const { data } = await api.post('/orders', {});
  return data;
}
