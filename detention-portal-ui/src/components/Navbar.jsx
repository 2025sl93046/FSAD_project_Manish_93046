import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <>
      <div className="top-header">
        <div className="ashoka-wheel">⚙</div>
        <div className="top-header-text">
          <h1>Criminal Detention Portal</h1>
          <p>Ministry of Home Affairs | Government of India | गृह मंत्रालय | भारत सरकार</p>
        </div>
        <div className="top-header-logos">
          <div>🇮🇳 INDIA.GOV.IN</div>
          <div>ISO 9001:2015 Certified</div>
          <div>Digital India Initiative</div>
        </div>
      </div>
      <nav className="navbar">
        <div className="navbar-brand">CDP v2.4.1 | Criminal Detention Portal</div>
        {auth && (
          <div className="navbar-right">
            <span className="navbar-user">👤 {auth.username} [{auth.role}]</span>
            <button className="btn btn-danger btn-sm" onClick={handleLogout}>LOGOUT</button>
          </div>
        )}
      </nav>
    </>
  );
}
