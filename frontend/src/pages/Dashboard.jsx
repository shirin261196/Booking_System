import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!token) {
    navigate('/login', { replace: true });
    return null;
  }

  return (
    <div style={{ padding: 24, textAlign: 'center' }}>
      <h1>Dashboard</h1>
      <p>Welcome to the Scheduled Class Slot Booking System.</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
