import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { users } from '../data/store.js';
import { User } from '../types.js';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Thiếu token' });
  }
  const token = authHeader.substring('Bearer '.length);
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { userId: string };
    const user = users.find(u => u.id === payload.userId);
    if (!user) return res.status(401).json({ message: 'Token không hợp lệ' });
    req.authUser = user as User;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Xác thực thất bại' });
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.authUser || req.authUser.role !== 'admin') {
    return res.status(403).json({ message: 'Yêu cầu quyền quản trị' });
  }
  next();
}
