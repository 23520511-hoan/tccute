import { v4 as uuid } from 'uuid';
import bcrypt from 'bcryptjs';
import { User, Author, Publisher, Category, Book, CartItem, Order } from '../types.js';

export const users: User[] = [];
export const authors: Author[] = [];
export const publishers: Publisher[] = [];
export const categories: Category[] = [];
export const books: Book[] = [];
export const cartItems: CartItem[] = [];
export const orders: Order[] = [];

function seedOnce() {
  if (users.length > 0) return;
  const adminPasswordHash = bcrypt.hashSync('admin123', 8);
  users.push({ id: uuid(), name: 'Admin', email: 'admin@readly.local', passwordHash: adminPasswordHash, role: 'admin' });

  const catFiction: Category = { id: uuid(), name: 'Tiểu thuyết' };
  const catTech: Category = { id: uuid(), name: 'Công nghệ' };
  categories.push(catFiction, catTech);

  const auth1: Author = { id: uuid(), name: 'Nguyễn Nhật Ánh' };
  const auth2: Author = { id: uuid(), name: 'Robert C. Martin' };
  authors.push(auth1, auth2);

  const pub1: Publisher = { id: uuid(), name: 'NXB Trẻ' };
  const pub2: Publisher = { id: uuid(), name: 'Pearson' };
  publishers.push(pub1, pub2);

  books.push(
    { id: uuid(), title: 'Tôi thấy hoa vàng trên cỏ xanh', description: 'Một câu chuyện tuổi thơ', authorId: auth1.id, publisherId: pub1.id, categoryId: catFiction.id, price: 85000, stock: 20, coverUrl: '' },
    { id: uuid(), title: 'Clean Code', description: 'Sổ tay thực hành lập trình', authorId: auth2.id, publisherId: pub2.id, categoryId: catTech.id, price: 350000, stock: 15, coverUrl: '' },
  );
}

seedOnce();
