import { useEffect, useState } from 'react';
import { getCart, removeCartItem, updateCartItem } from '../services/cart';
import { createOrder } from '../services/orders';

export default function CartPage() {
  const [items, setItems] = useState<any[]>([]);
  const total = items.reduce((s, it) => s + it.quantity * (it.book?.price ?? 0), 0);

  useEffect(() => { refresh(); }, []);

  function refresh() { getCart().then(setItems).catch(() => setItems([])); }

  return (
    <div>
      <h2>Giỏ hàng</h2>
      {items.length === 0 ? <div>Giỏ hàng trống</div> : (
        <div>
          {items.map(it => (
            <div key={it.id} style={{ display: 'grid', gridTemplateColumns: '1fr 120px 120px 100px', gap: 8, alignItems: 'center' }}>
              <div>{it.book?.title}</div>
              <input type="number" min={1} value={it.quantity} onChange={e => updateCartItem(it.id, Number(e.target.value)).then(refresh)} />
              <div>{(it.book?.price ?? 0).toLocaleString()} đ</div>
              <button onClick={() => removeCartItem(it.id).then(refresh)}>Xóa</button>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
            <b>Tổng</b>
            <b>{total.toLocaleString()} đ</b>
          </div>
          <button onClick={() => createOrder().then(() => { alert('Đã tạo đơn hàng'); refresh(); })} style={{ marginTop: 8 }}>Tạo đơn hàng</button>
        </div>
      )}
    </div>
  );
}
