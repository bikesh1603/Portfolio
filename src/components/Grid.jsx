export default function Grid({ items, projects }) {
  return (
    <div className="grid">
      {items &&
        items.map((item, i) => (
          <div key={i} className="card reveal">
            {item}
          </div>
        ))}

      {projects &&
        projects.map((p, i) => (
          <div key={i} className="project-card reveal">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
    </div>
  );
}
