import React, { useState } from 'react';
import toast from 'react-hot-toast';
import Api from '../services/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await Api.post('/api/user/forgot-password', { email });
      toast.success(res.data.message || 'Reset email sent (dev)');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Error sending reset');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Forgot Password</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <button type="submit" disabled={loading}>{loading ? 'Sending...' : 'Send reset link'}</button>
      </form>
    </div>
  );
};

export default ForgotPassword;
