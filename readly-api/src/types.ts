export type Role = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
}

export interface Category {
  id: string;
  name: string;
}

export interface Author {
  id: string;
  name: string;
}

export interface Publisher {
  id: string;
  name: string;
}

export interface Book {
  id: string;
  title: string;
  description: string;
  authorId: string;
  publisherId: string;
  categoryId: string;
  price: number;
  stock: number;
  coverUrl?: string;
}

export interface CartItem {
  id: string;
  userId: string;
  bookId: string;
  quantity: number;
}

export interface OrderItem {
  bookId: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  createdAt: string;
}
