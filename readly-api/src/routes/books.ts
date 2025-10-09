import { Router } from 'express';
import { v4 as uuid } from 'uuid';
import { books } from '../data/store.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', (req, res) => {
  const q = String(req.query.q ?? '').toLowerCase();
  const categoryId = String(req.query.categoryId ?? '');
  const authorId = String(req.query.authorId ?? '');
  const publisherId = String(req.query.publisherId ?? '');

  const filtered = books.filter(b => {
    const matchesQ = q ? (b.title.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)) : true;
    const matchesCat = categoryId ? b.categoryId === categoryId : true;
    const matchesAuthor = authorId ? b.authorId === authorId : true;
    const matchesPublisher = publisherId ? b.publisherId === publisherId : true;
    return matchesQ && matchesCat && matchesAuthor && matchesPublisher;
  });

  res.json({ items: filtered });
});

router.get('/:id', (req, res) => {
  const item = books.find(b => b.id === req.params.id);
  if (!item) return res.status(404).json({ message: 'Không tìm thấy' });
  res.json(item);
});

router.post('/', authenticate, requireAdmin, (req, res) => {
  const { title, description, authorId, publisherId, categoryId, price, stock, coverUrl } = req.body ?? {};
  if (!title || !authorId || !publisherId || !categoryId || price == null || stock == null) {
    return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });
  }
  const created = { id: uuid(), title, description: description ?? '', authorId, publisherId, categoryId, price: Number(price), stock: Number(stock), coverUrl };
  books.push(created);
  res.status(201).json(created);
});

router.put('/:id', authenticate, requireAdmin, (req, res) => {
  const item = books.find(b => b.id === req.params.id);
  if (!item) return res.status(404).json({ message: 'Không tìm thấy' });
  const { title, description, authorId, publisherId, categoryId, price, stock, coverUrl } = req.body ?? {};
  item.title = title ?? item.title;
  item.description = description ?? item.description;
  item.authorId = authorId ?? item.authorId;
  item.publisherId = publisherId ?? item.publisherId;
  item.categoryId = categoryId ?? item.categoryId;
  item.price = price != null ? Number(price) : item.price;
  item.stock = stock != null ? Number(stock) : item.stock;
  item.coverUrl = coverUrl ?? item.coverUrl;
  res.json(item);
});

router.delete('/:id', authenticate, requireAdmin, (req, res) => {
  const idx = books.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Không tìm thấy' });
  const [removed] = books.splice(idx, 1);
  res.json(removed);
});

export default router;
