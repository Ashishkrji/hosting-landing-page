import React from "react";
// import "./HostingPlans.css";

const HostingPlans = () => {
  const plans = [
    { icon: "💾", title: "Shared Hosting", desc: "Best for small sites", price: "$2.99/mo" },
    { icon: "☁️", title: "VPS Hosting", desc: "Power and flexibility", price: "$12.99/mo" },
    { icon: "🖥️", title: "Dedicated Hosting", desc: "For large enterprises", price: "$60.00/mo" },
  ];

  return (
    <section className="hosting-plans">
      <div className="container">
        <h3>Our Hosting Plans</h3>
        <div className="plans">
          {plans.map((plan, index) => (
            <div key={index} className="plan">
              <i>{plan.icon}</i>
              <h4>{plan.title}</h4>
              <p>{plan.desc}</p>
              <span>{plan.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HostingPlans;
