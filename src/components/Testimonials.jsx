import React from "react";
// import "./Testimonials.css";

const Testimonials = () => {
  const reviews = [
    { name: "Mary Lee", text: "Excellent uptime and support. Highly recommended!" },
    { name: "Adam Levine", text: "Affordable and powerful hosting!" },
    { name: "John Smith", text: "The best hosting company I’ve used." },
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <h3>What Our Customers Say</h3>
        <div className="review-boxes">
          {reviews.map((r, i) => (
            <div key={i} className="review">
              <p>“{r.text}”</p>
              <h5>{r.name}</h5>
              <span>⭐⭐⭐⭐⭐</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
