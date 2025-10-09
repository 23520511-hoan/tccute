import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getBook } from '../services/catalog';
import { addToCart } from '../services/cart';

export default function BookDetailPage() {
  const { id } = useParams();
  const [book, setBook] = useState<any>(null);
  useEffect(() => { if (id) getBook(id).then(setBook); }, [id]);
  if (!book) return <div>Đang tải...</div>;
  return (
    <div>
      <h2>{book.title}</h2>
      <p>{book.description}</p>
      <div>Giá: {book.price.toLocaleString()} đ</div>
      <button onClick={() => addToCart(book.id, 1).then(() => alert('Đã thêm vào giỏ'))}>Thêm giỏ</button>
    </div>
  );
}
