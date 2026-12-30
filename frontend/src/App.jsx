import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router';
import Auth from './Auth';
import Dashboard from './Dashboard';
import ProtectedRoute from './ProtectedRoute';
import './App.css';

function App() {
  // The theme is 'dark' or 'light'. The last choice is saved in the browser.
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  // App.css reads this attribute to choose the colors
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Routes>
      {/* The app always starts from the login page */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Auth theme={theme} toggleTheme={toggleTheme} />} />

      {/* All other pages need a login */}
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Dashboard theme={theme} toggleTheme={toggleTheme} />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
