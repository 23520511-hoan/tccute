import { useEffect, useState } from 'react';
import { listOrders } from '../services/orders';

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => { listOrders().then(setOrders).catch(() => setOrders([])); }, []);
  return (
    <div>
      <h2>Đơn hàng</h2>
      {orders.map(o => (
        <div key={o.id} style={{ border: '1px solid #eee', padding: 8, marginBottom: 8 }}>
          <div>Mã đơn: {o.id}</div>
          <div>Thời gian: {new Date(o.createdAt).toLocaleString()}</div>
          <div>Tổng: {o.total.toLocaleString()} đ</div>
        </div>
      ))}
    </div>
  );
}
