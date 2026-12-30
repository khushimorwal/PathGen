import { NavLink } from 'react-router';
import { logout } from './api';
import Icon from './Icon';

function Sidebar({ user, roadmaps }) {
  // Show only the 5 newest roadmaps. The History page shows all of them.
  const recentRoadmaps = roadmaps.slice(0, 5);

  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="orb orb-small"></span>
        PathGen
      </div>

      {/* NavLink adds the class "active" to the link of the open page */}
      <nav className="sidebar-nav">
        <NavLink to="/home" className="sidebar-link">
          <Icon name="plus" /> New Roadmap
        </NavLink>
        <NavLink to="/history" className="sidebar-link">
          <Icon name="history" /> History
        </NavLink>
        <NavLink to="/resources" className="sidebar-link">
          <Icon name="book" /> Resources
        </NavLink>
        <NavLink to="/profile" className="sidebar-link">
          <Icon name="user" /> Profile
        </NavLink>
      </nav>

      {recentRoadmaps.length > 0 && (
        <div className="sidebar-recent">
          <p className="sidebar-heading">Your roadmaps</p>
          {recentRoadmaps.map((roadmap) => (
            <NavLink to={`/roadmap/${roadmap._id}`} className="recent-link" key={roadmap._id}>
              {roadmap.query}
            </NavLink>
          ))}
        </div>
      )}

      <div className="sidebar-user">
        {user && (
          <>
            <span className="avatar">{user.name.charAt(0).toUpperCase()}</span>
            <span className="sidebar-user-name">{user.name}</span>
          </>
        )}
        <button className="icon-button" onClick={logout} aria-label="Log out" title="Log out">
          <Icon name="logout" />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
