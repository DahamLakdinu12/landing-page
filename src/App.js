import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <h1>GIZMO</h1>
        <p>We provide solutions for your growth!</p>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h2>Your Solution, Our Service</h2>
        <p>We provide high-quality services to help your business succeed.</p>
        <button>Get Started</button>
      </section>

      {/* Services Section */}
      <section className="services">
        <h2>Our Services</h2>
        <div className="service-list">
          <div className="service-item">
            <h3>Web Development</h3>
            <p>We build modern and responsive websites.</p>
          </div>
          <div className="service-item">
            <h3>Mobile Apps</h3>
            <p>High-quality apps for iOS and Android platforms.</p>
          </div>
          <div className="service-item">
            <h3>SEO & Marketing</h3>
            <p>Boost your online presence effectively.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>About Us</h2>
        <p>
          We are a team of passionate developers and designers committed to
          delivering excellent digital solutions for your business.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 My Business. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;