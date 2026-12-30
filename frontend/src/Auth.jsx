import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router';
import { apiRequest, getToken, saveToken } from './api';
import Icon from './Icon';

// The login and signup page
function Auth({ theme, toggleTheme }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      if (isLogin) {
        const data = await apiRequest('/api/auth/login', 'POST', { email, password });
        // Save the token, so the user stays logged in after a page refresh
        saveToken(data.token);
        navigate('/home');
      } else {
        await apiRequest('/api/auth/signup', 'POST', { name, email, password });
        setIsLogin(true);
        setSuccessMessage('Signup successful. Please log in.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Switches between the login form and the signup form
  const handleSwitch = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccessMessage('');
  };

  // A user who is already logged in does not need this page
  if (getToken()) {
    return <Navigate to="/home" replace />;
  }

  return (
    <div className="auth-page">
      <button className="theme-button" onClick={toggleTheme}>
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>

      <div className="auth-card">
        <span className="orb"></span>
        <h1 className="auth-wordmark">PathGen</h1>
        <p className="auth-subtitle">
          {isLogin ? 'Welcome back. Log in to continue your path.' : 'Create an account and start your IT journey.'}
        </p>

        {!isLogin && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="auth-field"
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="auth-field"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="auth-field"
        />

        <button onClick={handleSubmit} disabled={loading} className="auth-button">
          {isLogin ? 'Log in' : 'Sign up'}
        </button>

        {error && <p className="auth-error">{error}</p>}
        {successMessage && <p className="auth-success">{successMessage}</p>}

        <p className="auth-switch" onClick={handleSwitch}>
          {isLogin ? (
            <>Don't have an account? <span>Sign up</span></>
          ) : (
            <>Already have an account? <span>Log in</span></>
          )}
        </p>
      </div>
    </div>
  );
}

export default Auth;