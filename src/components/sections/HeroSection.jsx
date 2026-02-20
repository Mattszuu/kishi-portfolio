import { Sunflower, Daisy, Lemon } from "../decorations";
import { Button } from "../ui";

const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

const HeroSection = () => (
  <section className="hero">
    <div className="hero-decorations">
      <Sunflower size={80} className="float-decoration d1" />
      <Daisy size={50} className="float-decoration d2" />
      <Lemon size={40} className="float-decoration d3" />
      <Sunflower size={60} className="float-decoration d4" />
      <Daisy size={45} className="float-decoration d5" />
      <Lemon size={35} className="float-decoration d6" />
    </div>

    <div className="hero-content">
      <div className="hero-badge">✨ Content Creator</div>
      <h1 className="hero-name">Kishi Muji</h1>
      <p className="hero-intro">
        I am open to brand collaborations, sponsored content, ad campaigns, and
        live streaming partnerships that align with my values and audience.
      </p>
      <div className="hero-cta">
        <Button variant="primary" onClick={() => scrollToSection("contact")}>
          Work With Me
        </Button>
        <Button variant="secondary" onClick={() => scrollToSection("gallery")}>
          View Portfolio
        </Button>
      </div>
    </div>

    <div className="hero-image-container">
      <div className="hero-image-frame">
        <img src="/images/Kishi.jpg" alt="Kishi Muji" className="hero-image" />
      </div>
    </div>
  </section>
);

export default HeroSection;
