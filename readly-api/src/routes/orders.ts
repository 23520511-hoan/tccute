import { Router } from 'express';
import { v4 as uuid } from 'uuid';
import { authenticate } from '../middleware/auth.js';
import { orders, cartItems, books } from '../data/store.js';

const router = Router();

router.get('/', authenticate, (req, res) => {
  const userId = req.authUser!.id;
  const items = orders.filter(o => o.userId === userId);
  res.json({ items });
});

router.post('/', authenticate, (req, res) => {
  const userId = req.authUser!.id;
  const items = cartItems.filter(ci => ci.userId === userId);
  if (items.length === 0) return res.status(400).json({ message: 'Giỏ hàng trống' });
  const orderItems = items.map(ci => {
    const book = books.find(b => b.id === ci.bookId)!;
    return { bookId: ci.bookId, quantity: ci.quantity, price: book.price };
  });
  const total = orderItems.reduce((sum, it) => sum + it.quantity * it.price, 0);
  const order = { id: uuid(), userId, items: orderItems, total, createdAt: new Date().toISOString() };
  orders.push(order);
  // clear cart
  for (let i = cartItems.length - 1; i >= 0; i--) {
    if (cartItems[i].userId === userId) cartItems.splice(i, 1);
  }
  res.status(201).json(order);
});

router.delete('/:id', authenticate, (req, res) => {
  const userId = req.authUser!.id;
  const idx = orders.findIndex(o => o.id === req.params.id && o.userId === userId);
  if (idx === -1) return res.status(404).json({ message: 'Không tìm thấy' });
  const [removed] = orders.splice(idx, 1);
  res.json(removed);
});

export default router;
