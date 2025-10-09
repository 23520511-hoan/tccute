import { useState } from 'react';
import api from '../services/http';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { data } = await api.post('/auth/forgot-password', { email });
    setMessage(data.message || 'Nếu email tồn tại, đường dẫn khôi phục đã được gửi');
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 360, margin: '24px auto', display: 'grid', gap: 8 }}>
      <h2>Quên mật khẩu</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <button type="submit">Gửi yêu cầu</button>
      {message && <div style={{ color: 'green' }}>{message}</div>}
    </form>
  );
}
