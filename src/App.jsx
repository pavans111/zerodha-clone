import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ContentSections from "./components/ContentSections";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ContentSections />
      </main>
      <Footer />
    </>
  );
}

export default App;