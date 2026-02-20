import { Sunflower, Daisy } from '../decorations';

const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <Daisy size={25} />
      <span>© 2026 Kishi Muji. Crafted with 💛</span>
      <Sunflower size={25} />
    </div>
  </footer>
);

export default Footer;
