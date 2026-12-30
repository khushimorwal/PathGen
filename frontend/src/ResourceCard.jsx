// Shows one learning resource. Used on the roadmap and on the Resources page.
function ResourceCard({ resource }) {
  return (
    <a href={resource.url} target="_blank" rel="noreferrer" className="resource-card">
      <span className="resource-title">{resource.title}</span>

      {resource.description && <span className="info-text">{resource.description}</span>}

      {/* Old roadmaps do not have a type and level, so we check first */}
      {resource.type && (
        <span className="badge-row">
          <span className="badge">{resource.type}</span>
          <span className={`badge badge-${resource.level}`}>{resource.level}</span>
        </span>
      )}
    </a>
  );
}

export default ResourceCard;
