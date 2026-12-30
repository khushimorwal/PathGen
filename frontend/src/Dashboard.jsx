import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router';
import { apiRequest } from './api';
import Sidebar from './Sidebar';
import Icon from './Icon';
import Home from './Home';
import History from './History';
import RoadmapPage from './RoadmapPage';
import Resources from './Resources';
import Profile from './Profile';

// The layout after login: sidebar on the left, the open page on the right.
// It loads the user and the roadmaps once and gives them to all pages.
function Dashboard({ theme, toggleTheme }) {
  const [user, setUser] = useState(null);
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const location = useLocation();

  // Start every new page from the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const userData = await apiRequest('/api/auth/profile');
        setUser(userData);

        const roadmapData = await apiRequest('/api/roadmap/my-roadmaps');
        setRoadmaps(roadmapData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Called after a new roadmap is generated, so it appears in the sidebar
  const reloadRoadmaps = async () => {
    const roadmapData = await apiRequest('/api/roadmap/my-roadmaps');
    setRoadmaps(roadmapData);
  };

  return (
    <div className="dashboard">
      <Sidebar user={user} roadmaps={roadmaps} />

      <main className="main-panel">
        <button className="theme-button" onClick={toggleTheme}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>

        {error && <p className="error-text">{error}</p>}
        {loading && <p className="empty-box">Loading...</p>}

        {/* Show the pages only after the data has been loaded */}
        {!loading && !error && (
          <Routes>
            <Route path="/home" element={<Home user={user} reloadRoadmaps={reloadRoadmaps} />} />
            <Route path="/history" element={<History roadmaps={roadmaps} />} />
            <Route path="/roadmap/:id" element={<RoadmapPage roadmaps={roadmaps} />} />
            <Route path="/resources" element={<Resources roadmaps={roadmaps} />} />
            <Route
              path="/profile"
              element={
                <Profile user={user} roadmaps={roadmaps} theme={theme} toggleTheme={toggleTheme} />
              }
            />
            {/* An unknown URL opens the home page */}
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
