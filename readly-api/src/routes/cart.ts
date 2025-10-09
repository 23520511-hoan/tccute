import { Router } from 'express';
import { v4 as uuid } from 'uuid';
import { authenticate } from '../middleware/auth.js';
import { cartItems, books } from '../data/store.js';

const router = Router();

router.get('/', authenticate, (req, res) => {
  const userId = req.authUser!.id;
  const items = cartItems.filter(ci => ci.userId === userId).map(ci => ({
    ...ci,
    book: books.find(b => b.id === ci.bookId),
  }));
  res.json({ items });
});

router.post('/', authenticate, (req, res) => {
  const userId = req.authUser!.id;
  const { bookId, quantity } = req.body ?? {};
  if (!bookId || !quantity) return res.status(400).json({ message: 'Thiếu thông tin' });
  const existing = cartItems.find(ci => ci.userId === userId && ci.bookId === bookId);
  if (existing) {
    existing.quantity += Number(quantity);
    return res.json(existing);
  }
  const created = { id: uuid(), userId, bookId, quantity: Number(quantity) };
  cartItems.push(created);
  res.status(201).json(created);
});

router.put('/:id', authenticate, (req, res) => {
  const userId = req.authUser!.id;
  const { id } = req.params;
  const item = cartItems.find(ci => ci.id === id && ci.userId === userId);
  if (!item) return res.status(404).json({ message: 'Không tìm thấy' });
  const { quantity } = req.body ?? {};
  if (quantity != null) item.quantity = Number(quantity);
  res.json(item);
});

router.delete('/:id', authenticate, (req, res) => {
  const userId = req.authUser!.id;
  const { id } = req.params;
  const idx = cartItems.findIndex(ci => ci.id === id && ci.userId === userId);
  if (idx === -1) return res.status(404).json({ message: 'Không tìm thấy' });
  const [removed] = cartItems.splice(idx, 1);
  res.json(removed);
});

export default router;
