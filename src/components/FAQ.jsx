import React, { useState } from "react";
// import "./FAQ.css";

const FAQ = () => {
  const [open, setOpen] = useState(null);

  const faqs = [
    { q: "What is a hosting service?", a: "Hosting allows you to store and access your website online." },
    { q: "Can I upgrade my plan later?", a: "Yes, you can upgrade or downgrade anytime." },
    { q: "Do you offer 24/7 support?", a: "Absolutely! Our team is available around the clock." },
  ];

  return (
    <section className="faq">
      <div className="container">
        <h3>Frequently Asked Questions</h3>
        {faqs.map((faq, i) => (
          <div key={i} className="faq-item">
            <div className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
              {faq.q} <span>{open === i ? "−" : "+"}</span>
            </div>
            {open === i && <p className="faq-answer">{faq.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
