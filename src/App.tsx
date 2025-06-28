import React from 'react';
import HeroScrollAnimation from '@/components/ui/hero-scroll-animation';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactForm } from '@/components/sections/ContactForm';
import { Footer } from '@/components/sections/Footer';
import { Toaster } from '@/components/ui/toaster';
import './App.css';

function App() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Scroll Animation */}
      <HeroScrollAnimation />
      
      {/* Featured Work Section */}
      <FeaturedWork />
      
      {/* About/Bio Section */}
      <AboutSection />
      
      {/* Contact Form Section */}
      <ContactForm />
      
      {/* Footer */}
      <Footer />
      
      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}

export default App;