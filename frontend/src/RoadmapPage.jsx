import { useParams, Link } from 'react-router';
import RoadmapView from './RoadmapView';

// Shows one saved roadmap. Its id comes from the URL: /roadmap/<id>
function RoadmapPage({ roadmaps }) {
  const { id } = useParams();
  const roadmap = roadmaps.find((item) => item._id === id);

  if (!roadmap) {
    return <p className="empty-box">This roadmap was not found.</p>;
  }

  return (
    <div className="page">
      <Link to="/history" className="text-link">Back to history</Link>
      <RoadmapView
        heading={roadmap.query}
        roadmapText={roadmap.roadmapText}
        steps={roadmap.steps || []}
        resources={roadmap.resourcesUsed || []}
      />
    </div>
  );
}

export default RoadmapPage;
