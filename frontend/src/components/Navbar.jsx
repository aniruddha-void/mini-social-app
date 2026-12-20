import { useNavigate } from 'react-router-dom';
import Avatar from './Avatar';
import './Navbar.css';

function Navbar({ user, onLogout, onAvatarClick }) {
  const navigate = useNavigate();
  const displayName = user?.name || user?.username || '';

  return (
    <header className="nav">
      <div className="nav-in">
        <div className="brand">
          <img className="logo-img" src="/logo.png" alt="MiniSocial" />
        </div>

        {user?.token ? (
          <div className="me">
            <button
              className="me-av-btn"
              type="button"
              aria-label="Change avatar"
              onClick={onAvatarClick}
            >
              <Avatar id={user.avatar} size={36} />
            </button>
            <span className="me-name">{displayName}</span>
            <button className="btn-out" type="button" onClick={onLogout}>
              Logout
            </button>
          </div>
        ) : (
          <div className="me">
            <button
              className="btn-out"
              type="button"
              onClick={() => navigate('/login')}
            >
              Login
            </button>
            <button
              className="btn-nav-primary"
              type="button"
              onClick={() => navigate('/signup')}
            >
              Signup
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
