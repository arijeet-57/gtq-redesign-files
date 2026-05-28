"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SocialProof } from "@/components/SocialProof";
import { FeatureCards } from "@/components/FeatureCards";
import { MboticsProduct } from "@/components/MboticsProduct";
import { TechDetail } from "@/components/TechDetail";
import { OperatorConsole } from "@/components/OperatorConsole";
import { Applications } from "@/components/Applications";
import { BuiltInIndia } from "@/components/BuiltInIndia";
import { CTABand } from "@/components/CTABand";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const handleDone = useCallback(() => setLoading(false), []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onDone={handleDone} />}
      </AnimatePresence>

      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <SocialProof />
        <FeatureCards />
        <MboticsProduct />
        <TechDetail />
        <OperatorConsole />
        <Applications />
        <BuiltInIndia />
        <CTABand />
        <Footer />
      </main>
    </>
  );
}
