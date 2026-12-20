import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import AvatarPicker from '../components/AvatarPicker';
import './AuthPage.css';

const PEOPLE = [
  { skin: '#E8B796', hair: '#2B211C', shirt: '#4B5563' },
  { skin: '#C98B67', hair: '#3A2418', shirt: '#9CA3AF' },
  { skin: '#F0C9A8', hair: '#6B4A2E', shirt: '#374151' },
  { skin: '#B97A56', hair: '#1F1A17', shirt: '#6B7280' },
];

function AvatarSvg({ person }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <path d="M10 80c0-17 13-25 30-25s30 8 30 25z" fill={person.shirt} />
      <rect x="34" y="44" width="12" height="14" rx="5" fill={person.skin} />
      <circle cx="40" cy="34" r="14" fill={person.skin} />
      <path
        d="M25.5 33c-1-11 6-18 14.5-18s15.5 7 14.5 18c-3-6-8-9-14.5-9s-11.5 3-14.5 9z"
        fill={person.hair}
      />
      <circle cx="35" cy="35" r="1.4" fill="#2B2B2B" />
      <circle cx="45" cy="35" r="1.4" fill="#2B2B2B" />
      <path
        d="M36 41q4 3 8 0"
        stroke="#2B2B2B"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AuthPage({ mode = 'login' }) {
  const navigate = useNavigate();

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPw, setShowLoginPw] = useState(false);

  const [signupName, setSignupName] = useState('');
  const [signupUsername, setSignupUsername] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupAvatar, setSignupAvatar] = useState('avatar-1');
  const [showSignupPw, setShowSignupPw] = useState(false);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [likeCount, setLikeCount] = useState(139);
  const [heartPop, setHeartPop] = useState(false);

  useEffect(() => {
    setError('');
  }, [mode]);

  const switchMode = (targetMode) => {
    setError('');
    navigate(targetMode === 'login' ? '/login' : '/signup');
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const email = loginEmail.trim();
    const password = loginPassword;

    if (!email || !password) {
      setError('All fields are required');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
      localStorage.setItem('name', res.data.name);
      localStorage.setItem(
        'avatar',
        res.data.avatar || res.data.user?.avatar || 'avatar-1'
      );
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const name = signupName.trim();
    const username = signupUsername.trim();
    const email = signupEmail.trim();
    const password = signupPassword;

    if (!name || !username || !email || !password) {
      setError('All fields are required');
      return;
    }
    if (!/^[a-zA-Z0-9_.]{3,}$/.test(username)) {
      setError('Username must be at least 3 characters (letters, numbers, _, . only)');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await api.post('/api/auth/signup', {
        name,
        username,
        email,
        password,
        avatar: signupAvatar,
      });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLikeBox = () => {
    setLikeCount((prev) => prev + 1);
    setHeartPop(true);
    setTimeout(() => setHeartPop(false), 180);
  };

  const displayCardName = signupName.trim() || 'Your Name';
  const cleanPillUser = signupUsername.replace(/^@+/, '').replace(/\s+/g, '').toLowerCase();
  const displayPillUser = `@${cleanPillUser || 'username'} just posted`;

  return (
    <div className="auth-page">
      <main className="shell" data-mode={mode}>
        {/* Login form (left) */}
        <section className="form login" aria-label="Sign in">
          <h1>Sign In</h1>
          <p className="sub">Enter your email and password to continue.</p>
          <form onSubmit={handleLoginSubmit} noValidate autoComplete="off">
            <div className="field">
              <label htmlFor="l-email">Email</label>
              <div className="inp">
                <input
                  id="l-email"
                  type="email"
                  placeholder="you@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="l-pass">Password</label>
              <div className="inp pw">
                <input
                  id="l-pass"
                  type={showLoginPw ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="toggle"
                  onClick={() => setShowLoginPw((prev) => !prev)}
                >
                  {showLoginPw ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
            <button className="primary" type="submit" disabled={loading}>
              {loading ? 'Please wait...' : 'Login'}
            </button>
            {mode === 'login' && error && <p className="auth-error">{error}</p>}
          </form>
          <p className="switch-note">
            New here?{' '}
            <button type="button" onClick={() => switchMode('signup')}>
              Create account
            </button>
          </p>
        </section>

        {/* Signup form (right) */}
        <section className="form signup" aria-label="Create account">
          <h1>Sign Up</h1>
          <p className="sub">Create your account to start posting.</p>
          <form onSubmit={handleSignupSubmit} noValidate autoComplete="off">
            <div className="field">
              <label htmlFor="s-name">Name</label>
              <div className="inp">
                <input
                  id="s-name"
                  type="text"
                  placeholder="Your name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="s-user">Username</label>
              <div className="inp">
                <input
                  id="s-user"
                  type="text"
                  placeholder="username"
                  value={signupUsername}
                  onChange={(e) => setSignupUsername(e.target.value)}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="s-email">Email</label>
              <div className="inp">
                <input
                  id="s-email"
                  type="email"
                  placeholder="you@example.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="s-pass">Password</label>
              <div className="inp pw">
                <input
                  id="s-pass"
                  type={showSignupPw ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="toggle"
                  onClick={() => setShowSignupPw((prev) => !prev)}
                >
                  {showSignupPw ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
            <div className="field avatar-field">
              <span className="avatar-field-label">Choose your avatar</span>
              <AvatarPicker
                value={signupAvatar}
                onChange={setSignupAvatar}
                size={38}
              />
            </div>
            <button className="primary" type="submit" disabled={loading}>
              {loading ? 'Please wait...' : 'Create account'}
            </button>
            {mode === 'signup' && error && <p className="auth-error">{error}</p>}
          </form>
          <p className="switch-note">
            Already a member?{' '}
            <button type="button" onClick={() => switchMode('login')}>
              Sign in
            </button>
          </p>
        </section>

        {/* Sliding diagonal panel */}
        <aside className="panel" aria-hidden="false">
          <div className="pc">
            <div className="brand">
              <div className="logo">M</div>
              <span>MiniSocial</span>
            </div>

            <div className="mid">
              {PEOPLE.map((person, index) => (
                <div className="avc" key={index}>
                  <div className="av">
                    <AvatarSvg person={person} />
                  </div>
                  <span>User {index + 1}</span>
                </div>
              ))}

              <div className="postcard">
                <div className="pc-top">
                  <div className="pc-av">
                    <AvatarSvg person={PEOPLE[0]} />
                  </div>
                  <div className="pc-name">{displayCardName}</div>
                </div>
                <div className="pc-msg">Hello feed!</div>
              </div>

              <div className={`heartpill${heartPop ? ' pop' : ''}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.9 4.5 6.6 4.5c2 0 3.6 1 5.4 3 1.8-2 3.4-3 5.4-3 3.7 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z" />
                </svg>
                <span>{likeCount}</span>
              </div>
            </div>

            <div className="pill">
              <i />
              <span>{displayPillUser}</span>
            </div>

            <div className="actions">
              <button className="abox" type="button">
                <span className="ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                  </svg>
                </span>
                Post
              </button>
              <button className="abox" type="button" onClick={handleLikeBox}>
                <span className="ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
                  </svg>
                </span>
                Like
              </button>
              <button className="abox" type="button">
                <span className="ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
                Comment
              </button>
            </div>

            <button
              className="cta"
              type="button"
              onClick={() => switchMode(mode === 'login' ? 'signup' : 'login')}
            >
              {mode === 'login' ? 'Create account' : 'Sign in'}
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default AuthPage;
