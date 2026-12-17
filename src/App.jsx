import React from "react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experiences from "./sections/Experiences";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

const App = () => {
  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      <Navbar />
      {/* Hero section renders full width edge-to-edge */}
      <Hero />
      
      {/* Subsequent content sections are centered within container */}
      <main className="container mx-auto max-w-7xl">
        <About />
        <Projects />
        <Experiences />
        <Contact />
        <Footer />
      </main>
    </div>
  );
};

export default App;
