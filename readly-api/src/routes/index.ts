import { Router } from 'express';
import authRouter from './auth.js';
import usersRouter from './users.js';
import booksRouter from './books.js';
import authorsRouter from './authors.js';
import publishersRouter from './publishers.js';
import categoriesRouter from './categories.js';
import cartRouter from './cart.js';
import ordersRouter from './orders.js';

const router = Router();

router.use('/auth', authRouter);
router.use('/users', usersRouter);
router.use('/books', booksRouter);
router.use('/authors', authorsRouter);
router.use('/publishers', publishersRouter);
router.use('/categories', categoriesRouter);
router.use('/cart', cartRouter);
router.use('/orders', ordersRouter);

export default router;
