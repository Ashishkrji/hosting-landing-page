import React from "react";
// import "./Services.css";

const Services = () => {
  const services = [
    {
      title: "Web Hosting",
      desc: "Reliable and fast shared hosting for personal and business sites.",
    },
    {
      title: "Cloud Servers",
      desc: "Scalable cloud solutions for modern websites.",
    },
    {
      title: "Colocation",
      desc: "Secure data center for your infrastructure.",
    },
  ];

  return (
    <section className="services">
      <div className="container">
        <h3>Our Services</h3>
        <div className="service-boxes">
          {services.map((srv, i) => (
            <div key={i} className="service">
              <h4>{srv.title}</h4>
              <p>{srv.desc}</p>
              <button>Explore</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
