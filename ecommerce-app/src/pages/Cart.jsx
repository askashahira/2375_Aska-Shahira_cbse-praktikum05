// src/pages/Cart.jsx
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { z } from 'zod';
import dayjs from 'dayjs';

// Skema validasi dengan Zod
const checkoutSchema = z.object({
  nama: z.string().min(3, 'Nama minimal 3 karakter'),
  alamat: z.string().min(10, 'Alamat minimal 10 karakter'),
  telepon: z
    .string()
    .min(10, 'Nomor telepon minimal 10 digit')
    .max(13, 'Nomor telepon maksimal 13 digit')
    .regex(/^[0-9]+$/, 'Nomor telepon hanya boleh angka'),
});

export default function Cart() {
  const { items, totalPrice, removeItem, clearCart, updateQuantity } = useCart();

  const [showForm, setShowForm] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderDate, setOrderDate] = useState('');
  const [form, setForm] = useState({ nama: '', alamat: '', telepon: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleCheckout = () => {
    const result = checkoutSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors = {};
      result.error.errors.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    // Sukses
    const now = dayjs().format('dddd, DD MMMM YYYY - HH:mm');
    setOrderDate(now);
    setOrderSuccess(true);
    clearCart();
  };

  if (orderSuccess) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <div style={{ fontSize: '4rem' }}>✅</div>
        <h2 style={{ color: '#27AE60' }}>Pesanan Berhasil!</h2>
        <p>Terima kasih, <strong>{form.nama}</strong>!</p>
        <p style={{ color: '#666' }}>Pesanan akan dikirim ke: {form.alamat}</p>
        <p style={{ color: '#999', fontSize: '0.9rem' }}>
          📅 Tanggal Order: {orderDate}
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Keranjang Kosong</h2>
        <p>Belum ada produk di keranjang Anda.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Keranjang Belanja</h2>

      {items.map((item) => (
        <div key={item.id} style={{
          display: 'flex', alignItems: 'center', gap: '1rem',
          padding: '1rem', borderBottom: '1px solid #eee',
        }}>
          <img src={item.image} alt={item.title}
            style={{ width: '60px', height: '60px', objectFit: 'contain' }} />

          <div style={{ flex: 1 }}>
            <h4 style={{ margin: '0 0 0.25rem' }}>{item.title}</h4>
            <p style={{ margin: 0, color: '#666' }}>${item.price.toFixed(2)} / item</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={() => updateQuantity(item.id, -1)}
              style={{
                width: '30px', height: '30px', fontSize: '1.1rem',
                background: '#EBF5FB', color: '#1B4F72',
                border: '1px solid #D6EAF8', borderRadius: '4px', cursor: 'pointer',
              }}
            >−</button>
            <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: 'bold' }}>
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, +1)}
              style={{
                width: '30px', height: '30px', fontSize: '1.1rem',
                background: '#EBF5FB', color: '#1B4F72',
                border: '1px solid #D6EAF8', borderRadius: '4px', cursor: 'pointer',
              }}
            >+</button>
          </div>

          <p style={{ fontWeight: 'bold', minWidth: '70px', textAlign: 'right' }}>
            ${(item.price * item.quantity).toFixed(2)}
          </p>

          <button onClick={() => removeItem(item.id)}
            style={{
              background: '#e74c3c', color: 'white',
              border: 'none', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer',
            }}>
            Hapus
          </button>
        </div>
      ))}

      <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
        <h3>Total: ${totalPrice.toFixed(2)}</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: '0.75rem 2rem', background: '#27AE60',
            color: 'white', border: 'none', borderRadius: '4px',
            fontSize: '1rem', cursor: 'pointer',
          }}
        >
          {showForm ? 'Tutup Form' : 'Checkout'}
        </button>
      </div>

      {/* Form Checkout dengan Validasi Zod */}
      {showForm && (
        <div style={{
          marginTop: '2rem', padding: '1.5rem',
          border: '1px solid #D6EAF8', borderRadius: '8px',
          background: '#F8FBFF',
        }}>
          <h3 style={{ marginTop: 0 }}>Form Checkout</h3>

          {/* Nama */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>
              Nama Lengkap
            </label>
            <input
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Masukkan nama lengkap"
              style={{
                width: '100%', padding: '0.6rem', boxSizing: 'border-box',
                border: `1px solid ${errors.nama ? '#e74c3c' : '#D6EAF8'}`,
                borderRadius: '4px', fontSize: '1rem',
              }}
            />
            {errors.nama && <p style={{ color: '#e74c3c', margin: '0.25rem 0 0', fontSize: '0.85rem' }}>{errors.nama}</p>}
          </div>

          {/* Alamat */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>
              Alamat Pengiriman
            </label>
            <textarea
              name="alamat"
              value={form.alamat}
              onChange={handleChange}
              placeholder="Masukkan alamat lengkap"
              rows={3}
              style={{
                width: '100%', padding: '0.6rem', boxSizing: 'border-box',
                border: `1px solid ${errors.alamat ? '#e74c3c' : '#D6EAF8'}`,
                borderRadius: '4px', fontSize: '1rem', resize: 'vertical',
              }}
            />
            {errors.alamat && <p style={{ color: '#e74c3c', margin: '0.25rem 0 0', fontSize: '0.85rem' }}>{errors.alamat}</p>}
          </div>

          {/* Telepon */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>
              Nomor Telepon
            </label>
            <input
              name="telepon"
              value={form.telepon}
              onChange={handleChange}
              placeholder="Contoh: 08123456789"
              style={{
                width: '100%', padding: '0.6rem', boxSizing: 'border-box',
                border: `1px solid ${errors.telepon ? '#e74c3c' : '#D6EAF8'}`,
                borderRadius: '4px', fontSize: '1rem',
              }}
            />
            {errors.telepon && <p style={{ color: '#e74c3c', margin: '0.25rem 0 0', fontSize: '0.85rem' }}>{errors.telepon}</p>}
          </div>

          <button
            onClick={handleCheckout}
            style={{
              width: '100%', padding: '0.75rem',
              background: '#1B4F72', color: 'white',
              border: 'none', borderRadius: '4px',
              fontSize: '1rem', cursor: 'pointer',
            }}
          >
            Konfirmasi Pesanan
          </button>
        </div>
      )}
    </div>
  );
}