import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../services/auth';

export default function RegisterPage({ onRegistered }: { onRegistered: (u: any) => void }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const user = await register(name, email, password);
      onRegistered(user);
      navigate('/');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Đăng ký thất bại');
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 360, margin: '24px auto', display: 'grid', gap: 8 }}>
      <h2>Đăng ký</h2>
      <input placeholder="Họ tên" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Mật khẩu" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <button type="submit">Đăng ký</button>
    </form>
  );
}
