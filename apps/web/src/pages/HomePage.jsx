import React from 'react';
import { Helmet } from 'react-helmet';
import Navbar from '../components/navbar/Navbar.jsx';
import HeroSection from '../components/hero/HeroSection.jsx';
import AboutSection from '../components/about/AboutSection.jsx';
import StatsSection from '../components/stats/StatsSection.jsx';
import FeaturedProjects from '../components/projects/FeaturedProjects.jsx';
import ServicesShowcase from '../components/services/ServicesShowcase.jsx';
import PropertiesShowcase from '../components/properties/PropertiesShowcase.jsx';
import AIAssistant from '../components/chatbot/AIAssistant.jsx';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>AstraBuild - Building Tomorrow's Landmarks</title>
        <meta name="description" content="AstraBuild creates iconic spaces with modern engineering, timeless architecture, and premium living experiences. Explore our luxury properties and construction projects." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <StatsSection />
        <FeaturedProjects />
        <ServicesShowcase />
        <PropertiesShowcase />
        <AIAssistant />
      </div>
    </>
  );
}

export default HomePage;