import { useState } from 'react';
import ResourceCard from './ResourceCard';

// Shows only the resources of the user's own roadmaps.
// The user picks a roadmap, and we show the resources of that roadmap.
function Resources({ roadmaps }) {
  // The backend sends the newest roadmap first, so we select that one
  const [selectedId, setSelectedId] = useState(roadmaps.length > 0 ? roadmaps[0]._id : '');
  const [searchText, setSearchText] = useState('');

  const selectedRoadmap = roadmaps.find((roadmap) => roadmap._id === selectedId);

  // Get the groups of the selected roadmap, for example HTML, CSS, JavaScript
  let groups = [];
  if (selectedRoadmap && selectedRoadmap.steps && selectedRoadmap.steps.length > 0) {
    groups = selectedRoadmap.steps;
  } else if (selectedRoadmap && selectedRoadmap.resourcesUsed) {
    // Old roadmaps have no steps, so all their resources go in one group
    groups = [{ title: 'Resources', resources: selectedRoadmap.resourcesUsed }];
  }

  // Keep only the resources whose title contains the search text
  const visibleGroups = [];
  for (const group of groups) {
    const matches = group.resources.filter((resource) =>
      resource.title.toLowerCase().includes(searchText.trim().toLowerCase())
    );

    if (matches.length > 0) {
      visibleGroups.push({ title: group.title, resources: matches });
    }
  }

  return (
    <div className="page">
      <h1 className="page-heading">Your resources</h1>

      {roadmaps.length === 0 && (
        <p className="empty-box">Generate a roadmap first. Its resources will appear here.</p>
      )}

      {roadmaps.length > 0 && (
        <>
          <div className="filter-row">
            <select
              aria-label="Choose a roadmap"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="filter-field"
            >
              {roadmaps.map((roadmap) => (
                <option value={roadmap._id} key={roadmap._id}>
                  {roadmap.query} ({new Date(roadmap.createdAt).toLocaleDateString()})
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Search in these resources"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="filter-field"
            />
          </div>

          {visibleGroups.length === 0 && (
            <p className="empty-box">No resources found for this roadmap.</p>
          )}

          {visibleGroups.map((group) => (
            <div key={group.title}>
              <h3 className="section-heading">{group.title}</h3>
              <div className="card-grid">
                {group.resources.map((resource) => (
                  <ResourceCard resource={resource} key={resource.url} />
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default Resources;
