import React from 'react';
import Navbar from '@/components/ncaia/Navbar';
import HeroSection from '@/components/ncaia/HeroSection';
import EventCampaignBanner from '@/components/ncaia/EventCampaignBanner';
import AboutSection from '@/components/ncaia/AboutSection';
import VisionSection from '@/components/ncaia/VisionSection';
import SponsorsSection from '@/components/ncaia/SponsorsSection';
import Footer from '@/components/ncaia/Footer';
import Seo from '@/components/Seo';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Seo pageKey="home" />
      <Navbar />
      <HeroSection />
      <EventCampaignBanner />
      <AboutSection />
      <VisionSection />
      <SponsorsSection />
      <Footer />
    </div>
  );
}