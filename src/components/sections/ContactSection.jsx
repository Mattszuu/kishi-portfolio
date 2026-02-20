import { Sunflower, Daisy } from '../decorations';
import { SocialLink } from '../ui';

const SOCIAL_LINKS = [
  { href: 'https://www.instagram.com/aikaika_dolfo/', icon: '📸', label: 'Instagram' },
    { href: 'https://www.tiktok.com/@am_kishi', icon: '📱', label: 'TikTok' },
];

const ContactSection = () => (
  <section id="contact" className="contact-section">
    <div className="contact-decorations">
      <Sunflower size={50} className="contact-deco d1" />
      <Daisy size={40} className="contact-deco d2" />
    </div>

    <div className="contact-content">
      <h2>Let's Create Together</h2>
      <p>
        Ready to bring your brand to life? I'd love to hear about your project
        and explore how we can collaborate.
      </p>
      <div className="contact-links">
        {SOCIAL_LINKS.map((link) => (
          <SocialLink key={link.label} {...link} />
        ))}
      </div>
    </div>
  </section>
);

export default ContactSection;
