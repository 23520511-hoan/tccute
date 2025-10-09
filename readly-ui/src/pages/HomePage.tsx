import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { listAuthors, listBooks, listCategories, listPublishers } from '../services/catalog';
import { addToCart } from '../services/cart';

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [q, setQ] = useState(searchParams.get('q') ?? '');
  const [categoryId, setCategoryId] = useState(searchParams.get('categoryId') ?? '');
  const [authorId, setAuthorId] = useState(searchParams.get('authorId') ?? '');
  const [publisherId, setPublisherId] = useState(searchParams.get('publisherId') ?? '');

  const [categories, setCategories] = useState<any[]>([]);
  const [authors, setAuthors] = useState<any[]>([]);
  const [publishers, setPublishers] = useState<any[]>([]);
  const [books, setBooks] = useState<any[]>([]);

  useEffect(() => {
    Promise.all([listCategories(), listAuthors(), listPublishers()]).then(([cs, as, ps]) => {
      setCategories(cs); setAuthors(as); setPublishers(ps);
    });
  }, []);

  const params = useMemo(() => ({ q, categoryId, authorId, publisherId }), [q, categoryId, authorId, publisherId]);
  useEffect(() => {
    const clean: Record<string, string> = {};
    Object.entries(params).forEach(([k, v]) => { if (v) clean[k] = v; });
    setSearchParams(clean);
    listBooks(clean).then(setBooks);
  }, [params, setSearchParams]);

  return (
    <div>
      <h2>Khám phá sách</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 16 }}>
        <aside>
          <input placeholder="Tìm kiếm..." value={q} onChange={e => setQ(e.target.value)} style={{ width: '100%', marginBottom: 8 }} />
          <label>Danh mục</label>
          <select value={categoryId} onChange={e => setCategoryId(e.target.value)} style={{ width: '100%', marginBottom: 8 }}>
            <option value="">Tất cả</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <label>Tác giả</label>
          <select value={authorId} onChange={e => setAuthorId(e.target.value)} style={{ width: '100%', marginBottom: 8 }}>
            <option value="">Tất cả</option>
            {authors.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <label>Nhà XB</label>
          <select value={publisherId} onChange={e => setPublisherId(e.target.value)} style={{ width: '100%', marginBottom: 8 }}>
            <option value="">Tất cả</option>
            {publishers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </aside>
        <main>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px,1fr))', gap: 12 }}>
            {books.map(b => (
              <div key={b.id} style={{ border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
                <div style={{ fontWeight: 600, marginBottom: 8 }}>{b.title}</div>
                <div style={{ color: '#666', fontSize: 12, minHeight: 36 }}>{b.description}</div>
                <div style={{ margin: '8px 0' }}>{b.price.toLocaleString()} đ</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Link to={`/books/${b.id}`}><button>Chi tiết</button></Link>
                  <button onClick={() => addToCart(b.id, 1).then(() => alert('Đã thêm vào giỏ'))}>Thêm giỏ</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
