const BRANDS = [
  "New Balance",
  "Mondelez",
  "Tiam",
  "Therabreath",
  "Dr. Wolff",
  "Kalbe",
  "Huggies",
  "Luminosa",
];

const BrandingSection = () => (
  <section className="branding-section">
    <p className="brands-label">Trusted by</p>
    <div className="brands-row">
      {BRANDS.map((brand, index) => (
        <span key={brand} className="brand-name">
          {brand}
          {index < BRANDS.length - 1 && (
            <span className="brand-divider">•</span>
          )}
        </span>
      ))}
    </div>
  </section>
);

export default BrandingSection;
