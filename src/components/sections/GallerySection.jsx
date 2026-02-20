import { Sunflower } from "../decorations";

const GALLERY_ITEMS = [
  {
    brand: "Mondelez",
    description: "Food & Beverage",
    images: ["/images/gallery/tang-1.jpg", "/images/gallery/tang-2.jpg"],
  },
  {
    brand: "Mondelez",
    description: "Food & Beverage",
    images: [
      "/images/gallery/cadbury (1).jpg",
      "/images/gallery/cadbury (2).jpg",
      "/images/gallery/cadbury (3).jpg",
      "/images/gallery/cadbury.jpg",
    ],
  },
  {
    brand: "Mondelez",
    description: "Food & Beverage",
    images: ["/images/gallery/eden.jpg", "/images/gallery/eden (2).jpg"],
  },
  {
    brand: "Therabreath",
    description: "Oral Care",
    images: [
      "/images/gallery/therabreath (1).jpg",
      "/images/gallery/therabreath (5).jpg",
      "/images/gallery/therabreath (3).jpg",
      "/images/gallery/therabreath (6).jpg",
    ],
  },
  {
    brand: "Tiam",
    description: "Skincare",
    images: ["/images/gallery/tiam (1).jpg", "/images/gallery/tiam (2).jpg"],
  },
  {
    brand: "Kalbe",
    description: "Healthcare",
    images: ["/images/gallery/kalbe.jpg", "/images/gallery/kalbe (2).jpg"],
  },
  {
    brand: "New Balance",
    description: "Sportswear",
    images: ["/images/gallery/newbalance (4).jpg"],
  },
  {
    brand: "Huggies",
    description: "Baby Care",
    images: ["/images/gallery/huggies.jpg"],
  },
];

const GallerySection = () => (
  <section id="gallery" className="gallery-section">
    <div className="section-header">
      <Sunflower size={40} className="section-icon" />
      <h2>Featured Work</h2>
      <p className="section-subtitle">
        Livestreams, campaigns, and brand collaborations
      </p>
    </div>

    <div className="gallery-grid">
      {GALLERY_ITEMS.map((item, index) => (
        <div
          key={`${item.brand}-${index}`}
          className="gallery-card"
          style={{ animationDelay: `${index * 0.08}s` }}
        >
          <div
            className={`gallery-images ${item.images.length > 1 ? "multi" : ""}`}
          >
            {item.images.map((img, imgIndex) => (
              <div key={imgIndex} className="gallery-image-wrapper">
                <img
                  src={img}
                  alt={`${item.brand} - ${item.description}`}
                  className="gallery-image"
                />
              </div>
            ))}
            <div className="gallery-overlay">
              <span className="gallery-brand">{item.brand}</span>
            </div>
          </div>
          <div className="gallery-info">
            <h3>{item.brand}</h3>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </div>

    {/* AnyMind Talents Section */}
    <div className="talents-section">
      <div className="talents-content">
        <div className="talents-image-wrapper">
          <img
            src="/images/gallery/anymindtalent.jpg"
            alt="AnyMind Talents"
            className="talents-image"
          />
        </div>
        <div className="talents-info">
          <span className="talents-badge">🌟 Official Talent</span>
          <h3>AnyMind Group</h3>
          <p>
            Proud to be part of AnyMind's talented roster of content creators,
            working with top brands across Southeast Asia.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default GallerySection;
