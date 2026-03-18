export default function SearchBar({ value, onChange }) {
  return (
    <div style={{ marginBottom: '1.5rem' }}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="🔍 Cari produk..."
        style={{
          width: '100%', padding: '0.75rem 1rem',
          fontSize: '1rem', border: '2px solid #D6EAF8',
          borderRadius: '8px', outline: 'none',
          boxSizing: 'border-box',
        }}
        onFocus={(e) => e.target.style.borderColor = '#1B4F72'}
        onBlur={(e) => e.target.style.borderColor = '#D6EAF8'}
      />
    </div>
  );
}