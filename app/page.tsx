"use client";

import Layout from "./components/layout/Layout";
import HeroSection from "./components/homepage/HeroSection";
import CenterSection from './components/homepage/CenterSection';
// import cover3 from "./assets/images/cover3.jpg";

export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <CenterSection />
    </Layout>
  );
}