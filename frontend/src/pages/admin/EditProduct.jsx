import React, { useEffect, useState } from 'react';
import { getProduct, updateProduct } from '../../services/api';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await getProduct(id);
        setProduct(res.data);
      } catch (err) {
        alert('Failed to load');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Not found</div>;

  const submit = async (e) => {
    e.preventDefault();
    try {
      await updateProduct(id, product);
      navigate('/admin/products');
    } catch (err) {
      alert('Update failed');
    }
  };

  return (
    <main style={{ padding: 20 }}>
      <h1>Edit Product</h1>
      <form onSubmit={submit}>
        <div>
          <label>Name</label>
          <input value={product.name || ''} onChange={(e) => setProduct({ ...product, name: e.target.value })} required />
        </div>
        <div>
          <label>Price</label>
          <input value={product.price || ''} onChange={(e) => setProduct({ ...product, price: e.target.value })} required />
        </div>
        <div>
          <label>Description</label>
          <textarea value={product.description || ''} onChange={(e) => setProduct({ ...product, description: e.target.value })} />
        </div>
        <button type="submit">Save</button>
      </form>
    </main>
  );
}
