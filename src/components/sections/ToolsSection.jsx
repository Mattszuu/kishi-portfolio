import { Daisy } from '../decorations';

const TOOLS = [
  { name: 'Canva', icon: '🎨', description: 'Graphic Design & Visual Content' },
  { name: 'CapCut', icon: '🎬', description: 'Video Editing & Motion Graphics' },
];

const ToolsSection = () => (
  <section className="tools-section">
    <div className="section-header">
      <Daisy size={35} className="section-icon" />
      <h2>My Creative Tools</h2>
    </div>

    <div className="tools-grid">
      {TOOLS.map((tool, index) => (
        <div
          key={tool.name}
          className="tool-card"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <span className="tool-icon">{tool.icon}</span>
          <h3>{tool.name}</h3>
          <p>{tool.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default ToolsSection;
