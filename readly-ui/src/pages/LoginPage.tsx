import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/auth';

export default function LoginPage({ onLoggedIn }: { onLoggedIn: (u: any) => void }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@readly.local');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const user = await login(email, password);
      onLoggedIn(user);
      navigate('/');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Đăng nhập thất bại');
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 360, margin: '24px auto', display: 'grid', gap: 8 }}>
      <h2>Đăng nhập</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Mật khẩu" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <button type="submit">Đăng nhập</button>
      <div style={{ marginTop: 8 }}>
        <Link to="/forgot-password">Quên mật khẩu?</Link>
      </div>
    </form>
  );
}
