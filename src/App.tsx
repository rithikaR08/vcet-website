import React from "react";
import "./global.css";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Departments from "./Departments";
import Admissions from "./Admissions";
import Footer from "./Footer";

const App: React.FC = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Departments />
        <Admissions />
      </main>
      <Footer />
    </>
  );
};

export default App;
