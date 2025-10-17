import { Routes, Route, Link } from 'react-router-dom';
import Landing from './pages/Landing';

export default function App() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', color: '#222' }}>
      <header style={{ padding: '12px 24px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
        <Link to="/" style={{ fontWeight: 700 }}>Saylani Qarze Hasana</Link>
        <nav style={{ display: 'flex', gap: 12 }}>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="*" element={<div style={{ padding: 24 }}>Not Found</div>} />
      </Routes>
    </div>
  );
}
