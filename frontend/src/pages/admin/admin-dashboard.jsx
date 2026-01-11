import React, { useEffect, useState } from 'react';
import Api from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // client-side guard: require admin role
    const stored = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (!stored || !token) {
      navigate('/login');
      return;
    }
    const user = JSON.parse(stored);
    if (user.role !== 'admin') {
      navigate('/');
      return;
    }

    // set auth header for Api and then load users
    Api.defaults.headers.common.authorization = `Bearer ${token}`;

    const load = async () => {
      try {
        const res = await Api.get('/api/user/getAllUsers');
        setUsers(res.data.users || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <main style={{ padding: 20 }}>
      <h1>Admin Dashboard</h1>
      <nav style={{ marginBottom: 12 }}>
        <button onClick={() => navigate('/admin/products')}>Manage Products</button>
        <button onClick={() => navigate('/admin/products/add')} style={{ marginLeft: 8 }}>Add Product</button>
      </nav>
      <h2>Users</h2>
      <table border="1" cellPadding={8}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
