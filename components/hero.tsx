
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { useRef } from "react";

const programmes = [
  "PLAY GROUP",
  "NURSERY",
  "KINDERGARTEN",
  "DAYCARE",
  "ACTIVITIES",
];

const letters = [
  { char: "K", color: "#E35B62" },
  { char: "I", color: "#75B76C" },
  { char: "D", color: "#F2C34E" },
  { char: "S", color: "#E35B62" },
  { char: " ", color: "transparent" },
  { char: "Z", color: "#79A8E8" },
  { char: "O", color: "#E35B62" },
  { char: "N", color: "#75B76C" },
  { char: "E", color: "#F2C34E" },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative isolate flex min-h-[760px] items-center overflow-hidden bg-[#10245C] sm:min-h-[820px] lg:min-h-[880px]"
    >
      {/* FULL-SCREEN SLIDESHOW VIDEO */}
      <motion.div
        style={{ y: videoY, scale: videoScale }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <video
          className="absolute inset-0 h-full w-full object-cover object-center"
          src="/koustubha-hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      </motion.div>

      {/* VIDEO OVERLAYS */}
      <div className="absolute inset-0 z-10 bg-[#091A43]/10" />

      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#091A43]/65 via-[#10245C]/25 to-transparent" />

      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#091A43]/45 via-transparent to-[#091A43]/10" />

      {/* DECORATIVE DEPTH */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -right-28 top-16 z-10 h-[420px] w-[420px] rounded-full border border-white/25"
      />

      <div className="pointer-events-none absolute -right-12 top-32 z-10 h-[280px] w-[280px] rounded-full border border-[#FFD447]/35" />

      {/* HERO CONTENT */}
      <div className="container relative z-20 pb-32 pt-36 sm:pb-36 lg:pt-40">
        <div className="max-w-[900px]">

          {/* CERTIFICATION */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/70 bg-[#10245C]/85 px-5 py-3 text-white shadow-xl backdrop-blur-md"
          >
            <Sparkles size={18} className="text-[#FFD447]" />
            <span className="text-sm font-extrabold text-white">
              ISO 9001:2015 Certified Preschool
            </span>
          </motion.div>

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <p className="text-base font-black uppercase tracking-[5px] !text-[#FFE16B] drop-shadow-lg">
              Welcome to
            </p>

            <h1 className="mt-3 text-5xl font-black uppercase leading-[1.02] tracking-[-2px] !text-white drop-shadow-[0_5px_15px_#000000] sm:text-7xl lg:text-[100px]">
              KOUSTUBHA
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-0.5 text-4xl font-semibold sm:text-6xl lg:text-[76px]">
              {letters.map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 25, rotateX: -45 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.65, delay: 0.2 + index * 0.06 }}
                  style={{ color: item.color }}
                  className="font-serif italic drop-shadow-[0_3px_8px_#000000]"
                >
                  {item.char === " " ? "\u00A0" : item.char}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* KYC PROFILE */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 inline-block max-w-full rounded-xl border border-white/50 bg-[#10245C]/90 px-6 py-5 shadow-2xl sm:px-8 sm:py-6"
          >
            <h2 className="text-2xl font-black leading-tight !text-white sm:text-3xl lg:text-4xl">
              KNOW YOUR CHILD
            </h2>

            <p className="mt-3 text-lg font-extrabold !text-[#FFE16B] sm:text-xl">
              (KYC PROFILE)
            </p>

            <p className="mt-3 text-lg font-bold !text-white sm:text-xl">
              Your Pathway To Excellence
            </p>
          </motion.div>

          {/* PROGRAMMES */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-8 flex max-w-[850px] flex-wrap items-center gap-x-4 gap-y-3 rounded-lg border border-white/50 bg-[#10245C]/85 px-4 py-5 text-sm font-black tracking-wide text-white shadow-xl sm:text-base"
          >
            {programmes.map((programme, index) => (
              <span key={programme} className="flex items-center gap-4">
                <span className="text-white">{programme}</span>
                {index !== programmes.length - 1 && (
                  <span className="text-[#FFE16B]">|</span>
                )}
              </span>
            ))}
          </motion.div>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#admissions"
              className="group inline-flex min-h-[60px] items-center justify-center gap-3 rounded-xl bg-[#FFD447] px-8 text-base font-black text-[#14275F] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#FFE58A]"
            >
              Explore Admissions
              <ArrowUpRight size={20} />
            </a>

            <a
              href="#about"
              className="inline-flex min-h-[60px] items-center justify-center gap-3 rounded-xl border-2 border-white bg-[#142D79] px-8 text-base font-extrabold !text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#2855B5]"
            >
              <span className="!text-white">Discover Our Story</span>
              <ArrowUpRight size={18} className="text-white" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.a
        href="#about"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 rounded-full border border-white/60 bg-[#10245C] px-7 py-3 text-white shadow-2xl transition hover:bg-[#2455B5]"
      >
        <span className="whitespace-nowrap text-xs font-black uppercase tracking-[2.5px] !text-white sm:text-sm">
          Scroll to explore
        </span>
        <ArrowDown size={23} strokeWidth={3} className="text-[#FFD447]" />
      </motion.a>

      {/* COLOUR ACCENT */}
      <div className="absolute bottom-0 left-0 z-20 h-1.5 w-full bg-gradient-to-r from-[#E35B62] via-[#FFD447] to-[#75B76C]" />
    </section>
  );
}
