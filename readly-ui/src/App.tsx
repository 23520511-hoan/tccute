import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BookDetailPage from './pages/BookDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import OrdersPage from './pages/OrdersPage';
import AccountPage from './pages/AccountPage';
import AdminPage from './pages/AdminPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import { getMe, setAuthToken, clearAuthToken } from './services/auth';

export default function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setAuthToken(token);
      getMe().then((u) => setUser(u)).catch(() => clearAuth());
    }
  }, []);

  function clearAuth() {
    clearAuthToken();
    setUser(null);
    navigate('/login');
  }

  return (
    <div style={{ fontFamily: 'system-ui', maxWidth: 1000, margin: '0 auto', padding: 16 }}>
      <header style={{ display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Link to="/">Readly</Link>
          <nav style={{ display: 'flex', gap: 12 }}>
            <NavLink to="/">Trang chủ</NavLink>
            <NavLink to="/orders">Đơn hàng</NavLink>
            <NavLink to="/cart">Giỏ hàng</NavLink>
            {user?.role === 'admin' && <NavLink to="/admin">Quản trị</NavLink>}
          </nav>
        </div>
        <div>
          {user ? (
            <>
              <NavLink to="/account" style={{ marginRight: 12 }}>{user.name}</NavLink>
              <button onClick={clearAuth}>Đăng xuất</button>
            </>
          ) : (
            <>
              <NavLink to="/login" style={{ marginRight: 12 }}>Đăng nhập</NavLink>
              <NavLink to="/register">Đăng ký</NavLink>
            </>
          )}
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetailPage />} />
        <Route path="/login" element={<LoginPage onLoggedIn={(u) => setUser(u)} />} />
        <Route path="/register" element={<RegisterPage onRegistered={(u) => setUser(u)} />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/account" element={<AccountPage user={user} />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>

      <footer style={{ marginTop: 40, borderTop: '1px solid #eee', paddingTop: 16 }}>
        <small>© {new Date().getFullYear()} Readly</small>
      </footer>
    </div>
  );
}
