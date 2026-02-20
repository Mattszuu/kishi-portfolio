const Sunflower = ({ size = 60, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className={className}
  >
    {[...Array(12)].map((_, i) => (
      <ellipse
        key={i}
        cx="50"
        cy="20"
        rx="8"
        ry="18"
        fill="#FFD93D"
        transform={`rotate(${i * 30} 50 50)`}
        style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))' }}
      />
    ))}
    <circle cx="50" cy="50" r="16" fill="#8B4513" />
    <circle cx="50" cy="50" r="12" fill="#654321" />
    {[...Array(5)].map((_, i) => (
      <circle
        key={i}
        cx={46 + (i % 3) * 4}
        cy={46 + Math.floor(i / 3) * 4}
        r="1.5"
        fill="#3D2914"
      />
    ))}
  </svg>
);

export default Sunflower;
