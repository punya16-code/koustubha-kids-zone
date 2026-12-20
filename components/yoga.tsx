
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Flower2,
  Heart,
  Leaf,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";

const yogaPrograms = [
  {
    number: "01",
    title: "Sapta Yoga Dhyana",
    subtitle: "Yoga & meditation",
    icon: Flower2,
  },
  {
    number: "02",
    title: "Deep Meditation",
    subtitle: "A dedicated meditation practice",
    icon: Moon,
  },
  {
    number: "03",
    title: "Power Yoga",
    subtitle: "An active yoga practice",
    icon: Sun,
  },
  {
    number: "04",
    title: "Therapy Yoga",
    subtitle: "A specialised yoga programme",
    icon: Heart,
  },
  {
    number: "05",
    title: "Combination Yoga",
    subtitle: "A combination-based yoga practice",
    icon: Sparkles,
  },
  {
    number: "06",
    title: "Pregnancy Yoga",
    subtitle: "Yoga programme for pregnancy",
    icon: Leaf,
  },
];

export default function Yoga() {
  return (
    <section
      id="yoga"
      className="relative overflow-hidden bg-[#10245F] py-24 text-white sm:py-28 lg:py-32"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-[300px] w-[300px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-[#2455B5]/20 blur-3xl" />

      <div className="container relative z-10">

        {/* INTRO */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end"
        >
          <div>
            <span className="section-label !text-[#FFD447]">
              Koustubha Yoga Kendra
            </span>

            <h2 className="heading-display mt-6 max-w-3xl text-[43px] leading-[1.12] text-white sm:text-[56px] lg:text-[68px]">
              Find Your
              <br />
              <span className="text-[#FFD447]">Balance Within.</span>
            </h2>
          </div>

          <p className="max-w-xl text-[16px] leading-[1.9] text-white/70 sm:text-[18px] lg:pb-2">
            A space dedicated to yoga, meditation and mindful living.
            Explore the yoga programmes featured by Koustubha Yoga Kendra
            and discover a practice that suits your journey.
          </p>
        </motion.div>

        {/* FEATURE STRIP */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-14 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-r from-[#1C3B8B] to-[#17316F] p-7 sm:p-10 lg:mt-20 lg:p-14"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[3px] text-[#FFD447]">
                A moment for yourself
              </span>

              <h3 className="heading-display mt-4 max-w-2xl text-[31px] leading-tight text-white sm:text-[42px] lg:text-[48px]">
                Make space for movement, stillness and self-discovery.
              </h3>

              <p className="mt-5 max-w-xl text-[15px] leading-8 text-white/65 sm:text-[17px]">
                Explore yoga and meditation as part of a more mindful
                everyday routine.
              </p>
            </div>

            <div className="flex h-32 w-32 items-center justify-center rounded-full border border-[#FFD447]/40 bg-[#FFD447]/10 sm:h-40 sm:w-40">
              <Flower2
                size={76}
                strokeWidth={0.8}
                className="text-[#FFD447] sm:h-24 sm:w-24"
              />
            </div>
          </div>
        </motion.div>

        
{/* YOGA PHOTO GALLERY */}
<div className="mt-20">
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
  >
    <div>
      <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-[#FFD447]">
        Moments at Koustubha
      </span>
      <h3 className="heading-display mt-3 text-[32px] text-white sm:text-[40px]">
        Our Yoga Journey
      </h3>
    </div>

    <p className="max-w-sm text-[14px] leading-7 text-white/55">
      A glimpse into the practice, dedication and achievements
      of Koustubha Yoga Kendra.
    </p>
  </motion.div>

  <div className="rounded-2xl border border-white/15 bg-white/[0.035] p-3 sm:p-5 lg:p-6">

    {/* DESKTOP EDITORIAL LAYOUT */}
    <div className="hidden grid-cols-[1fr_1.65fr_1fr] gap-4 md:grid">

      {/* LEFT COLUMN */}
      <div className="grid grid-rows-2 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-xl"
        >
          <img
            src="/1.webp"
            alt="Yoga practice at Koustubha"
            loading="lazy"
            className="h-full min-h-[190px] w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="overflow-hidden rounded-xl"
        >
          <img
            src="/2.webp"
            alt="Yoga practice at Koustubha"
            loading="lazy"
            className="h-full min-h-[190px] w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </motion.div>
      </div>

      {/* CENTRE FEATURE IMAGE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative flex min-h-[410px] items-center justify-center overflow-hidden rounded-xl border border-[#FFD447]/40 bg-[#0B1944] p-3"
      >
        <img
          src="/6.webp"
          alt="Koustubha Yoga Kendra award recognition"
          loading="lazy"
          className="max-h-[500px] w-full object-contain"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081638]/80 to-transparent px-5 pb-5 pt-12">
          <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#FFD447]">
            A proud moment
          </span>
          <p className="mt-1 text-sm font-semibold text-white">
            Koustubha Yoga Kendra
          </p>
        </div>
      </motion.div>

      {/* RIGHT COLUMN */}
      <div className="grid grid-rows-3 gap-4">
        {["/3.webp", "/4.webp", "/5.webp"].map((image, index) => (
          <motion.div
            key={image}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="min-h-[125px] overflow-hidden rounded-xl"
          >
            <img
              src={image}
              alt={`Yoga practice at Koustubha ${index + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
        ))}
      </div>
    </div>

    {/* MOBILE LAYOUT */}
    <div className="grid grid-cols-2 gap-3 md:hidden">

      <div className="col-span-2 overflow-hidden rounded-xl border border-[#FFD447]/40 bg-[#0B1944] p-2">
        <img
          src="/6.webp"
          alt="Koustubha Yoga Kendra award recognition"
          loading="lazy"
          className="max-h-[380px] w-full object-contain"
        />
        <div className="px-3 pb-2 pt-3">
          <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#FFD447]">
            A proud moment
          </span>
          <p className="mt-1 text-sm font-semibold text-white">
            Koustubha Yoga Kendra
          </p>
        </div>
      </div>

      {["/1.webp", "/2.webp", "/3.webp", "/4.webp", "/5.webp"].map(
        (image, index) => (
          <motion.div
            key={image}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.07 }}
            className="aspect-[4/5] overflow-hidden rounded-xl"
          >
            <img
              src={image}
              alt={`Yoga practice at Koustubha ${index + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
        )
      )}
    </div>
  </div>
</div>


        {/* YOGA PROGRAMMES */}
        <div className="mt-20">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-[#FFD447]">
                Explore the offerings
              </span>

              <h3 className="heading-display mt-3 text-[32px] text-white sm:text-[40px]">
                Yoga Programmes
              </h3>
            </div>

            <p className="max-w-sm text-[14px] leading-7 text-white/55">
              Six programme names featured in the Koustubha Yoga Kendra brochure.
            </p>
          </div>

          <div className="grid border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-3">
            {yogaPrograms.map((program, index) => {
              const Icon = program.icon;

              return (
                <motion.div
                  key={program.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  className="group min-h-[220px] border-b border-r border-white/15 p-6 transition-colors duration-300 hover:bg-white/[0.06] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold tracking-widest text-[#FFD447]">
                      {program.number}
                    </span>

                    <Icon
                      size={25}
                      strokeWidth={1.5}
                      className="text-white/60 transition-all duration-300 group-hover:scale-110 group-hover:text-[#FFD447]"
                    />
                  </div>

                  <h4 className="heading-display mt-9 text-[23px] leading-tight text-white sm:text-[25px]">
                    {program.title}
                  </h4>

                  <p className="mt-3 text-[13px] leading-6 text-white/55">
                    {program.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CONTACT CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-9 sm:flex-row sm:items-center">
          <div>
            <h3 className="heading-display text-[26px] text-white sm:text-[31px]">
              Begin your wellness journey.
            </h3>

            <p className="mt-2 text-[14px] text-white/55">
              Contact Koustubha Yoga Kendra for programme details and availability.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-lg bg-[#FFD447] px-7 py-4 text-[14px] font-extrabold text-[#10245F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFE58A] sm:w-auto"
          >
            Get in Touch
            <ArrowUpRight size={18} />
          </a>
        </div>

        {/* DISCLAIMER */}
        <p className="mt-8 text-[11px] leading-6 text-white/40">
          Programme availability, schedules, eligibility and suitability should
          be confirmed directly with Koustubha Yoga Kendra.
        </p>

      </div>
    </section>
  );
}