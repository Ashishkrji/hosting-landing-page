import React from "react";
import "./CSS/Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-content">
        <h2>
          Empower Your <br />
          <span>Web Growth</span>
        </h2>
        <p>
          Experience next-gen hosting with lightning speed, robust security, and effortless scalability.
        </p>

        <div className="domain-search">
          <input type="text" placeholder="yourdomain.com" />
          <button>Search</button>
        </div>

        <div className="hero-buttons">
          <a href="#" className="btn primary">Get Started</a>
          <a href="#" className="btn secondary">Learn More</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
