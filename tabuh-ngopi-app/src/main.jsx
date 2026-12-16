import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import CustomerSite from './pages/CustomerSite';
import OwnerDashboard from './pages/OwnerDashboard';
import {
  loginOwner,
  getOwnerToken,
  logoutOwner,
} from './services/authService';
import './styles.css';

function OwnerLogin({ onLogin, onBack }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await loginOwner(username, password);
      onLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="owner-login-page">
      <form className="owner-login-card" onSubmit={handleSubmit}>
        <h1>Tabuh Ngopi</h1>
        <p>Owner Portal</p>

        <label>Username</label>
        <input
          type="text"
          placeholder="Masukkan username owner"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Masukkan password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        {error && <p className="owner-login-error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Memproses...' : 'Masuk'}
        </button>

        <button type="button" onClick={onBack}>
          Kembali ke halaman pelanggan
        </button>
      </form>
    </div>
  );
}

function App() {
  const [page, setPage] = useState(
    getOwnerToken() ? 'owner' : 'customer'
  );

  if (page === 'login') {
    return (
      <OwnerLogin
        onLogin={() => setPage('owner')}
        onBack={() => setPage('customer')}
      />
    );
  }

  if (page === 'owner') {
    return (
      <OwnerDashboard
        onBack={() => {
          logoutOwner();
          setPage('customer');
        }}
      />
    );
  }

  return <CustomerSite onOwner={() => setPage('login')} />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
