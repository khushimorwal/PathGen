import ResourceCard from './ResourceCard';

// Removes the markdown symbols that Gemini adds to its text
function cleanLine(line) {
  const lineWithDash = line.replace(/^\s*\*\s+/, '- ');
  return lineWithDash.replace(/\*/g, '');
}

// Splits the weekly plan text into weeks.
// Every "### Week 1: ..." heading starts a new week.
function parseWeeks(text) {
  const weeks = [];
  let currentWeek = { title: 'Overview', body: '' };

  for (const line of text.split('\n')) {
    const isHeading = line.startsWith('## ') || line.startsWith('### ');

    if (isHeading) {
      weeks.push(currentWeek);
      currentWeek = { title: cleanLine(line.replace(/^#+/, '')).trim(), body: '' };
    } else if (line.trim() !== '---') {
      currentWeek.body += cleanLine(line) + '\n';
    }
  }
  weeks.push(currentWeek);

  // Do not show weeks that have no text
  return weeks.filter((week) => week.body.trim() !== '');
}

// Shows one roadmap. Used for a new roadmap and for saved roadmaps.
function RoadmapView({ heading, roadmapText, steps, resources }) {
  const weeks = parseWeeks(roadmapText);

  return (
    <div>
      <h1 className="page-heading">{heading}</h1>

      {/* Part 1: topics in learning order, each with its own resources */}
      {steps.length > 0 && (
        <div>
          <h3 className="section-heading">What to learn, step by step</h3>
          {steps.map((step, i) => (
            <div className="roadmap-step" key={i}>
              <div className="step-marker">{i + 1}</div>
              <div className="step-content">
                <h4>{step.title}</h4>
                <div className="card-grid">
                  {step.resources.map((resource) => (
                    <ResourceCard resource={resource} key={resource.url} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Part 2: the weekly plan written by Gemini */}
      <h3 className="section-heading">Your weekly plan</h3>
      {weeks.map((week, i) => (
        <div className="week-card" key={i}>
          <h4>{week.title}</h4>
          <p>{week.body.trim()}</p>
        </div>
      ))}

      {/* Old roadmaps have no steps, so their resources are shown as one list */}
      {steps.length === 0 && resources.length > 0 && (
        <div>
          <h3 className="section-heading">Resources used</h3>
          <div className="card-grid">
            {resources.map((resource) => (
              <ResourceCard resource={resource} key={resource.url} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default RoadmapView;
