"use client";

import Layout from "./components/layout/Layout";
import HeroSection from "./components/homepage/HeroSection";
import CenterSection from './components/homepage/CenterSection';
import StoriesSection from './components/homepage/StoriesSection';
import LevelsSection from "./components/homepage/LevelsSection";

export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <CenterSection />
      <StoriesSection />  
      <LevelsSection />
    </Layout>
  );
}