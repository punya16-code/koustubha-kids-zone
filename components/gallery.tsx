
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  Palette,
  Music2,
  BookOpen,
  Sprout,
  Users,
} from "lucide-react";

const galleryItems = [
  {
    number: "01",
    title: "Little Moments",
    category: "Everyday Learning",
    icon: Camera,
    size: "lg:col-span-2 lg:row-span-2",
    background:
      "linear-gradient(145deg, #DCE7FA 0%, #B9CBEA 48%, #8FA9D7 100%)",
  },
  {
    number: "02",
    title: "Creative Corners",
    category: "Art & Expression",
    icon: Palette,
    size: "",
    background:
      "linear-gradient(145deg, #FFF0B8 0%, #F9D979 50%, #EFC45A 100%)",
  },
  {
    number: "03",
    title: "Music & Movement",
    category: "Performing Arts",
    icon: Music2,
    size: "",
    background:
      "linear-gradient(145deg, #E9DDF8 0%, #CDB7EA 55%, #A88BD5 100%)",
  },
  {
    number: "04",
    title: "Learning Together",
    category: "Classroom Experiences",
    icon: Users,
    size: "",
    background:
      "linear-gradient(145deg, #D9EDE4 0%, #A9D5BE 55%, #7DBB9D 100%)",
  },
  {
    number: "05",
    title: "Curious Minds",
    category: "Projects & Discovery",
    icon: BookOpen,
    size: "",
    background:
      "linear-gradient(145deg, #F7E1D9 0%, #EABDAA 55%, #D9977C 100%)",
  },
  {
    number: "06",
    title: "Outdoor Explorers",
    category: "Learning Beyond Class",
    icon: Sprout,
    size: "lg:col-span-2",
    background:
      "linear-gradient(110deg, #DDEBCB 0%, #BBD49A 55%, #91B778 100%)",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="section-padding overflow-hidden bg-white"
    >
      <div className="container">
        {/* SECTION INTRO */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
        >
          <div>
            <span className="section-label">
              A Glimpse of Koustubha
            </span>

            <h2 className="heading-display mt-5 max-w-3xl text-[43px] leading-[1.12] text-[#142D79] sm:text-[56px] lg:text-[64px]">
              Moments That
              <br />
              <span className="text-[#2455B5]">Make Memories.</span>
            </h2>
          </div>

          <p className="max-w-md text-[16px] leading-[1.9] text-[#65718A] sm:text-[17px] lg:pb-2">
            From creative exploration to everyday discoveries, every
            moment contributes to a child's learning journey.
          </p>
        </motion.div>

        {/* GALLERY GRID */}
        <div className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[250px] lg:mt-20 lg:auto-rows-[270px] lg:grid-cols-4 lg:gap-5">
          {galleryItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.07 }}
                className={`group relative overflow-hidden rounded-2xl ${item.size}`}
              >
                {/* TEMPORARY VISUAL PLACEHOLDER */}
                <div
                  className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ background: item.background }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#10245F]/65 via-transparent to-white/10" />

                <div className="absolute left-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/30 text-[#142D79] backdrop-blur-sm">
                  <Icon size={21} strokeWidth={1.7} />
                </div>

                <div className="absolute right-6 top-7 text-[11px] font-bold tracking-[2px] text-[#142D79]/65">
                  {item.number}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <span className="text-[9px] font-extrabold uppercase tracking-[2px] text-white/80">
                    {item.category}
                  </span>

                  <h3 className="heading-display mt-2 text-[25px] leading-tight text-white sm:text-[29px]">
                    {item.title}
                  </h3>

                  <span className="mt-3 inline-block rounded-full border border-white/60 bg-white/20 px-3 py-1 text-[9px] font-bold uppercase tracking-[1.5px] text-white backdrop-blur-sm">
                    School photo pending
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* PHOTO NOTE */}
        <div className="mt-8 flex items-start gap-3 rounded-xl bg-[#F7F9FD] p-5">
          <Camera
            size={19}
            className="mt-1 shrink-0 text-[#2455B5]"
          />
          <p className="text-[13px] leading-7 text-[#65718A]">
            These are temporary design placeholders, not actual photographs
            of Koustubha. Replace them with approved school photographs
            before publishing the website.
          </p>
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-[#E6EAF2] pt-9 sm:flex-row sm:items-center">
          <h3 className="heading-display max-w-xl text-[27px] leading-snug text-[#142D79] sm:text-[32px]">
            Every picture tells a story of growing up.
          </h3>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[14px] font-extrabold text-[#2455B5] transition-colors hover:text-[#142D79]"
          >
            Connect With Us
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
