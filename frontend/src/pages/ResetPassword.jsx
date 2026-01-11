import React, { useState } from 'react';
import toast from 'react-hot-toast';
import Api from '../services/api';

const ResetPassword = () => {
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await Api.post('/api/user/reset-password', { token, password });
      toast.success(res.data.message || 'Password reset');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Error resetting password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Token</label>
          <input type="text" value={token} onChange={(e) => setToken(e.target.value)} required />
        </div>
        <div>
          <label>New Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" disabled={loading}>{loading ? 'Resetting...' : 'Reset Password'}</button>
      </form>
    </div>
  );
};

export default ResetPassword;
