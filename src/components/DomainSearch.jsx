import React from "react";
// import "./DomainSearch.css";

const DomainSearch = () => {
  return (
    <section className="domain-section">
      <div className="container">
        <h3>Find Your Perfect Domain</h3>
        <div className="domain-bar">
          <input type="text" placeholder="Search your domain..." />
          <button>Search</button>
        </div>
      </div>
    </section>
  );
};

export default DomainSearch;
