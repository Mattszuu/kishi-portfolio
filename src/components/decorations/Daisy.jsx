const Daisy = ({ size = 50, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className={className}
  >
    {[...Array(8)].map((_, i) => (
      <ellipse
        key={i}
        cx="50"
        cy="25"
        rx="10"
        ry="20"
        fill="white"
        stroke="#FFF5F5"
        strokeWidth="1"
        transform={`rotate(${i * 45} 50 50)`}
        style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.08))' }}
      />
    ))}
    <circle cx="50" cy="50" r="14" fill="#FFD93D" />
    <circle cx="50" cy="50" r="10" fill="#FFC107" />
  </svg>
);

export default Daisy;
