import { Lemon, Daisy } from "../decorations";

const HOBBIES = [
  { emoji: "🎨", name: "Painting" },
  { emoji: "🎬", name: "Video Editing" },
  { emoji: "📱", name: "Content Creation" },
  { emoji: "🎤", name: "Singing" },
  { emoji: "📺", name: "Asian Dramas" },
];

const INTERESTS = [
  { emoji: "✈️", name: "Travel" },
  { emoji: "🎥", name: "Vlogging" },
  { emoji: "🖼️", name: "Arts" },
  { emoji: "💄", name: "Beauty" },
];

const AboutSection = () => (
  <section className="about-section">
    <div className="section-header">
      <Lemon size={40} className="section-icon" />
      <h2>Get to Know Me</h2>
      <p className="section-subtitle">Beyond the camera</p>
    </div>

    <div className="about-container">
      <div className="about-card">
        <div className="about-card-header">
          <Daisy size={30} />
          <h3>What I Love Doing</h3>
        </div>
        <div className="about-tags">
          {HOBBIES.map((hobby) => (
            <span key={hobby.name} className="about-tag">
              <span className="tag-emoji">{hobby.emoji}</span>
              {hobby.name}
            </span>
          ))}
        </div>
      </div>

      <div className="about-card">
        <div className="about-card-header">
          <Lemon size={30} />
          <h3>Things That Excite Me</h3>
        </div>
        <div className="about-tags">
          {INTERESTS.map((interest) => (
            <span key={interest.name} className="about-tag">
              <span className="tag-emoji">{interest.emoji}</span>
              {interest.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
