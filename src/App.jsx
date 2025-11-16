import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import WhyChoose from "./components/WhyChoose";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import DomainSearch from "./components/DomainSearch";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <HostingPlans />
      <WhyChoose />
      <Services />
      <Testimonials />
      <DomainSearch />
      <FAQ />
      <Footer />
    </>
  );
}

export default App;
