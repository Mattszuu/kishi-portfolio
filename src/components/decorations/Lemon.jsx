const Lemon = ({ size = 45, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
    {/* Outer rind */}
    <circle cx="50" cy="50" r="38" fill="#FFE135" />

    {/* White pith */}
    <circle cx="50" cy="50" r="32" fill="#FFFEF0" />

    {/* Inner flesh */}
    <circle cx="50" cy="50" r="28" fill="#FFF44F" />

    {/* Segments */}
    {[...Array(8)].map((_, i) => (
      <line
        key={i}
        x1="50"
        y1="50"
        x2={50 + 28 * Math.cos((i * 45 * Math.PI) / 180)}
        y2={50 + 28 * Math.sin((i * 45 * Math.PI) / 180)}
        stroke="#FFFEF0"
        strokeWidth="2"
      />
    ))}

    {/* Center */}
    <circle cx="50" cy="50" r="6" fill="#FFFEF0" />
  </svg>
);

export default Lemon;
