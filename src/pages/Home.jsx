import React from "react";
import Hero from "../components/Home/Hero";
import AboutPreview from "../components/Home/AboutPreview";
import Stats from "../components/Home/Stats";
import Projects from "../components/Home/Projects";
import FeaturedActivities from "../components/Home/FeaturedActivities";
import Stakeholders from "../components/Home/Stakeholders";
import Supporters from "../components/Home/Supporters";
import HomeGalleryStrip from "../components/Home/HomeGalleryStrip";
import ContactSection from "../components/contact/ContactSection";
import useDocumentMeta from "../hooks/useDocumentMeta";

const Home = () => {
  useDocumentMeta();

  return (
    <>
      <Hero />
      <AboutPreview />
      <Stats />
      <Projects />
      <FeaturedActivities />
      <Stakeholders />
      <Supporters />
      <HomeGalleryStrip />
      <ContactSection />
    </>
  );
};

export default Home;
