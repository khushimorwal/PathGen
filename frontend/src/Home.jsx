import { useState } from 'react';
import { useNavigate } from 'react-router';
import { apiRequest } from './api';
import Icon from './Icon';
import goals from './goals';

// The home page: the user writes a goal and generates a roadmap
function Home({ user, reloadRoadmaps }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!query.trim() || loading) return;

    setLoading(true);
    setError('');

    try {
      const newRoadmap = await apiRequest('/api/roadmap/generate', 'POST', { query });
      await reloadRoadmaps();
      // Open the page of the new roadmap
      navigate(`/roadmap/${newRoadmap._id}`);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Enter sends the goal, Shift + Enter makes a new line
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Clicking a card only fills the input, so the user can still change the text
  const handleGoalClick = (goalTitle) => {
    setQuery(`I want to learn ${goalTitle}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home">
      <span className="orb"></span>
      <p className="welcome-text">Welcome, {user.name}</p>
      <h1 className="home-heading">Start your IT journey today</h1>
      <p className="home-subtitle">
        Tell us your goal. Get a step-by-step roadmap with trusted resources for IT skills.
      </p>

      <div className="prompt-box">
        <textarea
          rows="2"
          placeholder="What do you want to learn? e.g. I want to learn MERN Stack"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className="prompt-actions">
          <span className="info-text">
            {loading ? 'Building your roadmap. This can take a few seconds...' : 'Press Enter to generate'}
          </span>
          <button
            className="send-button"
            onClick={handleSubmit}
            disabled={loading}
            aria-label="Generate roadmap"
          >
            <Icon name="send" />
          </button>
        </div>
      </div>

      {error && <p className="error-text">{error}</p>}

      <h2 className="section-heading">Choose a goal and see where it can take you</h2>
      <div className="goal-grid">
        {goals.map((goal) => (
          <button className="goal-card" key={goal.title} onClick={() => handleGoalClick(goal.title)}>
            <span className="goal-top">
              <span className="goal-icon"><Icon name={goal.icon} /></span>
              <Icon name="arrow" />
            </span>
            <span className="goal-title">{goal.title}</span>
            <span className="info-text">{goal.description}</span>
            <span className="career-label">You can become</span>
            {goal.careers.map((career) => (
              <span className="career" key={career}>{career}</span>
            ))}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Home;
