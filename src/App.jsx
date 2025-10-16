import React, { useEffect, useState } from "react";
import OmegaNavbar from "./Layout/Navbar";
import HomePage from "./Layout/HomePage";
import ThirdSection from "./Layout/RadiationSection";
// import { Navbar } from "react-bootstrap";
import Navbar from "./Layout/Navbar";
import RadiationSection from "./Layout/RadiationSection";
import RiskAndTruBlockSection from "./Layout/RiskAndTruBlockSection";
import SeamlessIntegrationSection from "./Layout/SeamlessIntegrationSection";

import CareStandardsSection from "./Layout/CareStandardsSection";
import LatestArticles from "./Layout/LatestArticle";
import Footer from "./Layout/Footer";

function App() {
  const [scrolled, setScrolled] = useState(false);

  // Change navbar background when scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) setScrolled(true);
      else setScrolled(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* <div className={scrolled ? "scrolled" : ""}>
        <OmegaNavbar />
      </div>
     
      <ThirdSection/> */}
      <Navbar />
      <HomePage />
      <RadiationSection />
      <RiskAndTruBlockSection />
      <SeamlessIntegrationSection />
      <CareStandardsSection />
      <LatestArticles />
      <Footer/>
    </>
  );
}

export default App;
