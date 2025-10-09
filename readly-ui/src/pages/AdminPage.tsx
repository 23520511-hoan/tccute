import { useEffect, useState } from 'react';
import api from '../services/http';

function CrudTable({ title, path, fields }: { title: string; path: string; fields: Array<{ key: string; label: string }> }) {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>({});

  async function load() {
    const { data } = await api.get(path);
    setItems(data.items || data);
  }

  useEffect(() => { load(); }, [path]);

  async function create() {
    const { data } = await api.post(path, form);
    setForm({});
    await load();
    return data;
  }

  async function update(id: string) {
    await api.put(`${path}/${id}`, form);
    setForm({});
    await load();
  }

  async function remove(id: string) {
    await api.delete(`${path}/${id}`);
    await load();
  }

  return (
    <div style={{ border: '1px solid #eee', padding: 8, marginBottom: 12 }}>
      <h3>{title}</h3>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
        {fields.map(f => (
          <input key={f.key} placeholder={f.label} value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
        ))}
        <button onClick={create}>Thêm</button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            {fields.map(f => <th key={f.key}>{f.label}</th>)}
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {items.map(it => (
            <tr key={it.id}>
              <td>{it.id}</td>
              {fields.map(f => (
                <td key={f.key}><input value={form.id === it.id ? (form[f.key] ?? it[f.key]) : it[f.key]}
                  onChange={e => setForm({ id: it.id, ...it, [f.key]: e.target.value })} /></td>
              ))}
              <td>
                <button onClick={() => update(it.id)}>Sửa</button>
                <button onClick={() => remove(it.id)} style={{ marginLeft: 6 }}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminPage() {
  return (
    <div>
      <h2>Quản trị</h2>
      <CrudTable title="Danh mục" path="/categories" fields={[{ key: 'name', label: 'Tên' }]} />
      <CrudTable title="Tác giả" path="/authors" fields={[{ key: 'name', label: 'Tên' }]} />
      <CrudTable title="Nhà xuất bản" path="/publishers" fields={[{ key: 'name', label: 'Tên' }]} />
      <CrudTable title="Sách" path="/books" fields={[
        { key: 'title', label: 'Tiêu đề' },
        { key: 'description', label: 'Mô tả' },
        { key: 'authorId', label: 'Tác giả ID' },
        { key: 'publisherId', label: 'NXB ID' },
        { key: 'categoryId', label: 'Danh mục ID' },
        { key: 'price', label: 'Giá' },
        { key: 'stock', label: 'Tồn kho' },
        { key: 'coverUrl', label: 'Ảnh bìa' },
      ]} />
    </div>
  );
}
