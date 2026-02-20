import { Lemon } from '../decorations';

const CONTENT = [
  { name: 'Oppo', type: 'Tech Review', description: 'Product showcase & unboxing content' },
  { name: 'Galinco', type: 'Lifestyle', description: 'Creative brand storytelling' },
  { name: 'Tiam', type: 'Beauty', description: 'Skincare routine & product features' },
];

const ContentSection = () => (
  <section className="content-section">
    <div className="section-header">
      <Lemon size={40} className="section-icon" />
      <h2>Content Created</h2>
      <p className="section-subtitle">Featured projects and creative campaigns</p>
    </div>

    <div className="content-grid">
      {CONTENT.map((item, index) => (
        <div
          key={item.name}
          className="content-card"
          style={{ animationDelay: `${index * 0.12}s` }}
        >
          <div className="content-preview">
            <div className="content-placeholder">
              <span>📸</span>
            </div>
          </div>
          <div className="content-info">
            <span className="content-type">{item.type}</span>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ContentSection;
