"use client";

import React from "react";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import PortfolioSections from "@/components/PortfolioSections";

export default function Home() {
  return (
    <main className="relative w-full bg-[#121212]">
      {/* Hero Canvas Scrollytelling Section (300vh container inside) */}
      <ScrollyCanvas />

      {/* Replaces Projects, Experience, Contact, Footer */}
      <PortfolioSections />
    </main>
  );
}
