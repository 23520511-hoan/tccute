import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';
import { users } from '../data/store.js';
import { authenticate } from '../middleware/auth.js';
import { Role, User } from '../types.js';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

function toPublicUser(user: User) {
  const { passwordHash, ...rest } = user;
  return rest;
}

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     summary: Đăng ký người dùng mới
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name: { type: string }
 *               email: { type: string }
 *               password: { type: string }
 *     responses:
 *       201:
 *         description: Tạo tài khoản thành công
 */
router.post('/register', (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!name || !email || !password) return res.status(400).json({ message: 'Thiếu thông tin' });
  const exists = users.find(u => u.email.toLowerCase() === String(email).toLowerCase());
  if (exists) return res.status(409).json({ message: 'Email đã tồn tại' });
  const passwordHash = bcrypt.hashSync(password, 8);
  const newUser: User = { id: uuid(), name, email, passwordHash, role: 'user' as Role };
  users.push(newUser);
  const token = jwt.sign({ userId: newUser.id }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ user: toPublicUser(newUser), token });
});

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Đăng nhập
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string }
 *               password: { type: string }
 *     responses:
 *       200:
 *         description: Đăng nhập thành công
 */
router.post('/login', (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) return res.status(400).json({ message: 'Thiếu thông tin' });
  const user = users.find(u => u.email.toLowerCase() === String(email).toLowerCase());
  if (!user) return res.status(401).json({ message: 'Sai email hoặc mật khẩu' });
  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Sai email hoặc mật khẩu' });
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ user: toPublicUser(user), token });
});

/**
 * @openapi
 * /api/auth/me:
 *   get:
 *     summary: Lấy thông tin người dùng hiện tại
 *     security: [{ bearerAuth: [] }]
 */
router.get('/me', authenticate, (req, res) => {
  if (!req.authUser) return res.status(401).json({ message: 'Chưa đăng nhập' });
  res.json({ user: toPublicUser(req.authUser) });
});

/**
 * @openapi
 * /api/auth/forgot-password:
 *   post:
 *     summary: Quên mật khẩu (giả lập)
 */
router.post('/forgot-password', (req, res) => {
  const { email } = req.body ?? {};
  const user = users.find(u => u.email.toLowerCase() === String(email ?? '').toLowerCase());
  if (!user) return res.json({ message: 'Nếu email tồn tại, đường dẫn khôi phục đã được gửi' });
  res.json({ message: 'Đã gửi email khôi phục (giả lập)' });
});

export default router;
