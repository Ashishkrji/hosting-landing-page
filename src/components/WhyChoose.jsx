import React from "react";
// import "./WhyChoose.css";

const WhyChoose = () => {
  const features = [
    "⚡ Super Easy to Use",
    "🛠️ Full Featured",
    "🚀 Fast & Reliable",
    "👩‍💻 24/7 Expert Support",
  ];

  return (
    <section className="why-us">
      <div className="container">
        <h3>Why Choose CloudDouble?</h3>
        <div className="features">
          {features.map((feature, i) => (
            <div key={i} className="feature">{feature}</div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
