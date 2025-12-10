export default function About() {
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1>About Electric Store</h1>
        <p>Your trusted partner for electronics and fashion since 2020</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Our Story</h2>
          <p>Electric Store was founded with a simple mission: to provide high-quality electronics and fashion products at affordable prices. We believe everyone deserves access to the latest technology and stylish fashion without breaking the bank.</p>
        </div>

        <div className="about-stats">
          <div className="stat-card">
            <h3>50,000+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat-card">
            <h3>1,000+</h3>
            <p>Products</p>
          </div>
          <div className="stat-card">
            <h3>5 Years</h3>
            <p>Experience</p>
          </div>
          <div className="stat-card">
            <h3>24/7</h3>
            <p>Support</p>
          </div>
        </div>

        <div className="about-section">
          <h2>Why Choose Us?</h2>
          <div className="features-list">
            <div className="feature-item">
              <span className="feature-icon">✅</span>
              <div>
                <h4>Quality Guaranteed</h4>
                <p>All products come with manufacturer warranty and quality assurance</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🚚</span>
              <div>
                <h4>Fast Delivery</h4>
                <p>Free shipping on orders above ₹999 with express delivery options</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🔒</span>
              <div>
                <h4>Secure Shopping</h4>
                <p>Your data is protected with industry-standard security measures</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-icon">💰</span>
              <div>
                <h4>Best Prices</h4>
                <p>Competitive pricing with regular offers and exchange programs</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h2>Our Mission</h2>
          <p>To democratize access to technology and fashion by offering premium products at affordable prices, backed by exceptional customer service and support.</p>
        </div>
      </div>
    </div>
  )
}