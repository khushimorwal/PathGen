import { Link } from 'react-router';

// Shows all roadmaps that the logged in user has generated
function History({ roadmaps }) {
  return (
    <div className="page">
      <h1 className="page-heading">Your saved roadmaps</h1>

      {roadmaps.length === 0 && (
        <p className="empty-box">You have not generated any roadmaps yet.</p>
      )}

      {roadmaps.map((roadmap) => (
        <Link to={`/roadmap/${roadmap._id}`} className="history-item" key={roadmap._id}>
          <span className="history-title">{roadmap.query}</span>
          <span className="info-text">{new Date(roadmap.createdAt).toLocaleDateString()}</span>
        </Link>
      ))}
    </div>
  );
}

export default History;
