const SocialLink = ({ href, icon, label }) => (
  <a href={href} className="social-link">
    <span>{icon}</span> {label}
  </a>
);

export default SocialLink;
