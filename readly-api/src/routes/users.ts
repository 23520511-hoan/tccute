import { Router } from 'express';
import { users } from '../data/store.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = Router();

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Tìm kiếm người dùng (admin)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema: { type: string }
 */
router.get('/', authenticate, requireAdmin, (req, res) => {
  const q = String(req.query.q ?? '').toLowerCase();
  const result = users
    .filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    .map(({ passwordHash, ...rest }) => rest);
  res.json({ items: result });
});

/**
 * @openapi
 * /api/users:
 *   post:
 *     summary: Thêm người dùng mới (admin)
 *     security: [{ bearerAuth: [] }]
 */
router.post('/', authenticate, requireAdmin, (req, res) => {
  return res.status(501).json({ message: 'Dùng /api/auth/register để tạo người dùng' });
});

export default router;
