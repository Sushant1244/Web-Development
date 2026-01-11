import React, { useState } from 'react';
import { createProduct } from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function AddProduct() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await createProduct({ name, price, description });
      navigate('/admin/products');
    } catch (err) {
      alert('Create failed');
    }
  };

  return (
    <main style={{ padding: 20 }}>
      <h1>Add Product</h1>
      <form onSubmit={submit}>
        <div>
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label>Price</label>
          <input value={price} onChange={(e) => setPrice(e.target.value)} required />
        </div>
        <div>
          <label>Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <button type="submit">Create</button>
      </form>
    </main>
  );
}
