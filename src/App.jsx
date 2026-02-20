import {
  HeroSection,
  ToolsSection,
  BrandingSection,
  GallerySection,
  AboutSection,
  ContactSection,
  Footer,
} from "./components";

import "./styles/portfolio.css";

function App() {
  return (
    <div className="portfolio-container">
      <HeroSection />
      <ToolsSection />
      <BrandingSection />
      <GallerySection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
