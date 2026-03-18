import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import Loading from '../components/Loading';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <Loading />;
  if (error) return <p style={{ color: 'red', padding: '2rem' }}>Error: {error}</p>;
  if (!product) return null;

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: '1.5rem', padding: '0.5rem 1rem',
          background: '#EBF5FB', color: '#1B4F72',
          border: 'none', borderRadius: '4px', cursor: 'pointer',
        }}
      >
        ← Kembali
      </button>

      <div style={{
        display: 'flex', gap: '2rem', flexWrap: 'wrap',
        background: 'white', borderRadius: '12px',
        padding: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}>
        <div style={{ flex: '0 0 300px', textAlign: 'center' }}>
          <img
            src={product.image}
            alt={product.title}
            style={{ width: '100%', maxHeight: '300px', objectFit: 'contain' }}
          />
        </div>

        <div style={{ flex: 1, minWidth: '250px' }}>
          <span style={{
            display: 'inline-block', padding: '0.25rem 0.75rem',
            background: '#EBF5FB', color: '#1B4F72',
            borderRadius: '20px', fontSize: '0.8rem',
            textTransform: 'capitalize', marginBottom: '0.75rem',
          }}>
            {product.category}
          </span>

          <h2 style={{ margin: '0 0 1rem', lineHeight: 1.4 }}>{product.title}</h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <span style={{ color: '#F39C12', fontSize: '1.1rem' }}>★</span>
            <span style={{ fontWeight: 'bold' }}>{product.rating?.rate}</span>
            <span style={{ color: '#999' }}>({product.rating?.count} ulasan)</span>
          </div>

          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#E67E22', margin: '0 0 1rem' }}>
            ${product.price.toFixed(2)}
          </p>

          <p style={{ color: '#555', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            {product.description}
          </p>

          <button
            onClick={handleAddToCart}
            style={{
              padding: '0.75rem 2rem', fontSize: '1rem',
              background: added ? '#27AE60' : '#1B4F72',
              color: 'white', border: 'none',
              borderRadius: '8px', cursor: 'pointer',
              transition: 'background 0.3s',
            }}
          >
            {added ? '✓ Ditambahkan!' : '+ Tambah ke Keranjang'}
          </button>
        </div>
      </div>
    </div>
  );
}