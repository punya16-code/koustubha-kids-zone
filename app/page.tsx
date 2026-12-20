
"use client";

import { useState } from "react";

import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Programmes from "@/components/programmes";
import Motors from "@/components/motors";
import Yoga from "@/components/yoga";
import Gallery from "@/components/gallery";
import Admissions from "@/components/admission";
import Reviews from "@/components/reviews";
import Contact from "@/components/contacts";
import AdmissionGate from "@/components/admission-gate";

export default function Home() {
  const [gateCompleted, setGateCompleted] = useState(false);

  return (
    <>
      {!gateCompleted && (
        <AdmissionGate
          onComplete={() => setGateCompleted(true)}
        />
      )}

      <Navbar />

      <main>
        <Hero />
        <About />
        <Programmes />
        <Motors />
        <Yoga />
        <Gallery />
        <Admissions />
        <Reviews />
        <Contact />
      </main>
    </>
  );
}