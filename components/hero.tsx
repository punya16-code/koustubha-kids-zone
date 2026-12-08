
"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#10265F] pt-[82px] text-white lg:pt-[94px]"
    >
      {/* Background details */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 top-28 h-[360px] w-[360px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#2455B5]/30 blur-3xl" />

      <div className="container relative grid min-h-[680px] items-center gap-14 py-16 lg:min-h-[760px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-[690px]"
        >
          <div className="mb-8 inline-flex items-center gap-3 border-b border-[#FFD447]/40 pb-3">
            <Sparkles size={17} className="text-[#FFD447]" />
            <span className="text-[11px] font-bold tracking-[3px] text-[#FFE995] sm:text-xs">
              A LEGACY OF LEARNING SINCE 1998
            </span>
          </div>

          <h1 className="text-[45px] font-black leading-[1.08] tracking-[-1.8px] sm:text-[58px] lg:text-[68px] xl:text-[76px]">
            Every Child.
            <br />
            A World of
            <br />
            <span className="text-[#FFD447]">
              Possibilities.
            </span>
          </h1>

          <p className="mt-8 max-w-[530px] text-[16px] leading-[1.9] text-blue-100 sm:text-[18px] lg:text-[19px]">
            A place where curiosity is encouraged, creativity
            is nurtured and every child's unique potential is
            given room to grow.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#admissions"
              className="primary-button w-full sm:w-auto"
            >
              Explore Admissions
              <ArrowRight size={18} />
            </a>

            <a
              href="#about"
              className="secondary-button w-full sm:w-auto"
            >
              Discover Koustubha
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Establishment detail */}
          <div className="mt-14 flex items-center gap-5 border-t border-white/15 pt-7">
            <div className="text-[38px] font-black leading-none text-[#FFD447] sm:text-[44px]">
              28
            </div>

            <div>
              <p className="text-sm font-bold text-white sm:text-base">
                Years of Learning & Growth
              </p>
              <p className="mt-1 text-xs text-blue-200 sm:text-sm">
                Established 14 November 1998
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[570px] lg:ml-auto"
        >
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-t-[180px] rounded-b-[24px] border border-white/20 bg-gradient-to-br from-[#DCE7FF] via-[#F6EFD9] to-[#B8C9EE] sm:rounded-t-[240px]">

            {/* Temporary photography treatment */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#E6EDFC] via-[#F8F1DD] to-[#B9CCEF] p-8 text-center">

              <div className="absolute inset-5 rounded-t-[160px] rounded-b-[16px] border border-white/60 sm:rounded-t-[210px]" />

              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white/80 shadow-xl sm:h-32 sm:w-32">
                <span className="koustubha-logo text-6xl text-[#142D79] sm:text-7xl">
                  K
                </span>
              </div>

              <p className="relative mt-7 text-2xl font-black text-[#142D79] sm:text-3xl">
                A Place to
                <br />
                Learn & Grow
              </p>

              <p className="relative mt-3 text-sm text-[#435477]">
                Koustubha Kids Zone
              </p>

              <div className="relative mt-7 rounded-full bg-[#142D79] px-5 py-2.5 text-[10px] font-bold tracking-[2px] text-white">
                SCHOOL PHOTOGRAPHY PENDING
              </div>
            </div>
          </div>

          {/* Floating detail */}
          <div className="absolute -bottom-5 -left-3 rounded-2xl bg-[#FFD447] px-5 py-4 text-[#142D79] shadow-2xl sm:-left-8 sm:px-7 sm:py-5">
            <p className="text-2xl font-black sm:text-3xl">
              Since '98
            </p>
            <p className="mt-1 text-[10px] font-bold tracking-wider sm:text-xs">
              GROWING TOGETHER
            </p>
          </div>

          <div className="absolute right-3 top-8 rounded-full border border-white/40 bg-white/15 px-4 py-2 text-[10px] font-bold tracking-wider text-white backdrop-blur-md sm:right-0 sm:top-16">
            LEARN · EXPLORE · DISCOVER
          </div>
        </motion.div>
      </div>

      {/* Bottom accent */}
      <div className="h-[7px] bg-gradient-to-r from-[#FFD447] via-[#FFF0A8] to-[#FFD447]" />
    </section>
  );
}
