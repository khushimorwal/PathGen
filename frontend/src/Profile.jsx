import { Link } from 'react-router';
import { logout } from './api';

// Shows the user's account, learning summary and settings
function Profile({ user, roadmaps, theme, toggleTheme }) {
  const joinDate = new Date(user.createdAt).toLocaleDateString();

  // Collect the resource links of all roadmaps.
  // A Set keeps every link only once, so repeated resources are not counted twice.
  const resourceUrls = new Set();
  for (const roadmap of roadmaps) {
    for (const resource of roadmap.resourcesUsed || []) {
      resourceUrls.add(resource.url);
    }
  }

  // The backend sends the newest roadmap first
  let lastActive = 'No roadmap yet';
  if (roadmaps.length > 0) {
    lastActive = new Date(roadmaps[0].createdAt).toLocaleDateString();
  }

  return (
    <div className="page">
      <div className="profile-top">
        {/* First letter of the name, shown inside a circle */}
        <span className="avatar avatar-large">{user.name.charAt(0).toUpperCase()}</span>
        <h1 className="page-heading">{user.name}</h1>
        <p className="info-text">{user.email}</p>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-value">{roadmaps.length}</span>
          <span className="info-text">Roadmaps created</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{resourceUrls.size}</span>
          <span className="info-text">Resources collected</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{lastActive}</span>
          <span className="info-text">Last roadmap</span>
        </div>
      </div>

      <h2 className="section-heading">Account</h2>
      <div className="settings-card">
        <div className="settings-row"><span>Name</span><span>{user.name}</span></div>
        <div className="settings-row"><span>Email</span><span>{user.email}</span></div>
        <div className="settings-row"><span>Member since</span><span>{joinDate}</span></div>
      </div>

      <h2 className="section-heading">Recent goals</h2>
      <div className="settings-card">
        {roadmaps.length === 0 && (
          <div className="settings-row"><span>You have not generated any roadmaps yet.</span></div>
        )}
        {roadmaps.slice(0, 3).map((roadmap) => (
          <div className="settings-row" key={roadmap._id}>
            <span>{roadmap.query}</span>
            <Link to={`/roadmap/${roadmap._id}`} className="text-link">Open</Link>
          </div>
        ))}
      </div>

      <h2 className="section-heading">Settings</h2>
      <div className="settings-card">
        <div className="settings-row">
          <span>Theme: {theme}</span>
          <button className="small-button" onClick={toggleTheme}>
            Use {theme === 'dark' ? 'light' : 'dark'} theme
          </button>
        </div>
        <div className="settings-row">
          <span>Log out of this account</span>
          <button className="small-button" onClick={logout}>Log out</button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
