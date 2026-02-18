import { useNavigate } from 'react-router-dom';
import './AppLayout.css';

export default function AppLayout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="app-layout">
      <header className="app-layout-header">
        <span className="app-layout-brand">Scheduled Class Slot Booking System</span>
        <button type="button" className="app-layout-logout" onClick={handleLogout}>
          <span className="app-layout-logout-icon" aria-hidden>→</span>
          Logout
        </button>
      </header>
      <main className="app-layout-main">
        {children}
      </main>
      <footer className="app-layout-footer">
        <div className="footer-icons">
          <span className="footer-icon" aria-label="Instagram">📷</span>
          <span className="footer-icon" aria-label="Facebook">f</span>
          <span className="footer-icon" aria-label="Twitter">𝕏</span>
          <span className="footer-icon" aria-label="WhatsApp">💬</span>
        </div>
        <p className="footer-contact">For inquiry: +44 123456789</p>
      </footer>
    </div>
  );
}
