export default function AccountPage({ user }: { user: any }) {
  if (!user) return <div>Vui lòng đăng nhập</div>;
  return (
    <div>
      <h2>Tài khoản</h2>
      <div>Họ tên: {user.name}</div>
      <div>Email: {user.email}</div>
      <div>Vai trò: {user.role}</div>
    </div>
  );
}
