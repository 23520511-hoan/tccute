import { Router } from 'express';
import { v4 as uuid } from 'uuid';
import { publishers } from '../data/store.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ items: publishers });
});

router.post('/', authenticate, requireAdmin, (req, res) => {
  const { name } = req.body ?? {};
  if (!name) return res.status(400).json({ message: 'Thiếu tên' });
  const created = { id: uuid(), name };
  publishers.push(created);
  res.status(201).json(created);
});

router.put('/:id', authenticate, requireAdmin, (req, res) => {
  const { id } = req.params;
  const { name } = req.body ?? {};
  const item = publishers.find(c => c.id === id);
  if (!item) return res.status(404).json({ message: 'Không tìm thấy' });
  item.name = name ?? item.name;
  res.json(item);
});

router.delete('/:id', authenticate, requireAdmin, (req, res) => {
  const { id } = req.params;
  const idx = publishers.findIndex(c => c.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Không tìm thấy' });
  const [removed] = publishers.splice(idx, 1);
  res.json(removed);
});

export default router;
