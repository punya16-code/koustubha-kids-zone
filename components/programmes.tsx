
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Heart,
  Palette,
  Shapes,
  Sparkles,
  Users,
  GraduationCap,
  Clock3,
} from "lucide-react";

const programmes = [
  {
    number: "01",
    title: "Play Group",
    category: "Early Years",
    description:
      "A warm and welcoming first step into the world of learning. Children are encouraged to explore their surroundings, discover new experiences and become comfortable in a group environment.",
    highlights: [
      "Play-based exploration",
      "Early social interaction",
      "Sensory experiences",
    ],
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85",
    icon: Heart,
  },
  {
    number: "02",
    title: "Nursery",
    category: "Early Years",
    description:
      "A space where curiosity takes the lead. Through age-appropriate activities, children begin expressing themselves, developing communication skills and discovering the joy of learning.",
    highlights: [
      "Language development",
      "Creative activities",
      "Learning through play",
    ],
    image:
      "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1000&q=85",
    icon: Palette,
  },
  {
    number: "03",
    title: "Kindergarten I",
    category: "Kindergarten",
    description:
      "Building on early discoveries, Kindergarten I encourages children to develop foundational skills while growing in confidence, independence and enthusiasm for new ideas.",
    highlights: [
      "Foundational learning",
      "Creative expression",
      "Confidence building",
    ],
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
    icon: BookOpen,
  },
  {
    number: "04",
    title: "Kindergarten II",
    category: "Kindergarten",
    description:
      "Encouraging greater independence and curiosity, this stage supports children's developing abilities and helps them approach new learning experiences with confidence.",
    highlights: [
      "Independent learning",
      "Problem-solving activities",
      "School readiness",
    ],
    image:
      "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=1000&q=85",
    icon: GraduationCap,
  },
  {
    number: "05",
    title: "Day Care",
    category: "Care",
    description:
      "A supportive environment for children who need care and supervision during the day. The focus is on providing a welcoming space where children can feel comfortable and cared for.",
    highlights: [
      "A welcoming environment",
      "Supervised daily activities",
      "Time for play and interaction",
    ],
    image:
      "https://images.unsplash.com/photo-1544776193-32d404ae6088?auto=format&fit=crop&w=1000&q=85",
    icon: Heart,
  },
  {
    number: "06",
    title: "After School Activities",
    category: "Enrichment",
    description:
      "Learning and discovery need not end with the classroom. After-school activities offer children opportunities to explore interests, express creativity and engage in experiences beyond regular lessons.",
    highlights: [
      "Creative exploration",
      "Interest-based activities",
      "Learning beyond the classroom",
    ],
    image:
      "https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&w=1000&q=85",
    icon: Sparkles,
  },
  {
    number: "07",
    title: "NTT Classes",
    category: "Teacher Training",
    description:
      "A teacher-training programme listed among the institution's offerings. Contact the centre directly to understand the course structure, eligibility, duration and current enrolment details.",
    highlights: [
      "Teacher-training pathway",
      "Course details on enquiry",
      "Eligibility confirmation",
    ],
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1000&q=85",
    icon: Users,
  },
  {
    number: "08",
    title: "Tuition",
    category: "Academic Support",
    description:
      "Additional academic support for learners who need help with their studies. Get in touch with the institution to know which subjects, classes and learning support options are currently available.",
    highlights: [
      "Additional learning support",
      "Academic practice",
      "Availability on enquiry",
    ],
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85",
    icon: BookOpen,
  },
];

export default function Programmes() {
  return (
    <section
      id="programmes"
      className="section-padding overflow-hidden bg-[#F7F9FD]"
    >
      <div className="container">
        {/* FULL-WIDTH INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-4xl sm:mb-16"
        >
          <span className="section-label">
            Our Programmes
          </span>

          <h2 className="heading-display mt-5 text-[40px] leading-[1.12] text-[#142D79] sm:text-[54px] lg:text-[64px]">
            Every Stage.
            <br />
            <span className="text-[#2455B5]">
              A New Beginning.
            </span>
          </h2>

          <p className="mt-6 max-w-3xl text-[15px] leading-[1.9] text-[#65718A] sm:text-[17px]">
            Every child has a unique way of discovering the world.
            At Koustubha Kids Zone, our programmes bring together
            learning, care and opportunities for growth at different
            stages of a child's journey.
          </p>

          <div className="mt-9 grid gap-4 border-y border-[#DDE3EF] py-6 sm:grid-cols-3 sm:gap-7">
            {[
              {
                icon: Shapes,
                title: "Explore",
                text: "Discover new ideas through experiences.",
              },
              {
                icon: Heart,
                title: "Grow",
                text: "Build confidence at every stage.",
              },
              {
                icon: Sparkles,
                title: "Discover",
                text: "Find joy in learning something new.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E9EFFB] text-[#2455B5]">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h3 className="text-[15px] font-bold text-[#172443]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-5 text-[#65718A]">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* PROGRAMME CARDS */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {programmes.map((programme, index) => {
            const Icon = programme.icon;

            return (
              <motion.article
                key={programme.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 2) * 0.1,
                }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5EAF3] bg-white shadow-[0_8px_30px_rgba(20,45,121,0.045)] transition-all duration-500 hover:-translate-y-2 hover:border-[#D7A900] hover:shadow-[0_20px_45px_rgba(20,45,121,0.11)]"
              >
                {/* IMAGE */}
                <div className="relative h-[220px] overflow-hidden sm:h-[250px]">
                  <img
                    src={programme.image}
                    alt={`${programme.title} learning environment`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2057]/65 via-transparent to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/40 bg-white/90 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[1.7px] text-[#142D79] backdrop-blur-sm">
                    {programme.category}
                  </span>

                  <span className="absolute bottom-5 left-5 text-[13px] font-bold tracking-[2px] text-white/80">
                    {programme.number}
                  </span>

                  <div className="absolute bottom-4 right-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-white/90 text-[#2455B5] shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>
                </div>

                {/* CARD CONTENT */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="heading-display text-[25px] leading-tight text-[#142D79] transition-colors duration-300 group-hover:text-[#2455B5] sm:text-[29px]">
                    {programme.title}
                  </h3>

                  <p className="mt-4 text-[14px] leading-[1.9] text-[#65718A] sm:text-[15px]">
                    {programme.description}
                  </p>

                  <div className="mt-6 border-t border-[#E8ECF3] pt-5">
                    <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[2px] text-[#9AA6BB]">
                      Learning highlights
                    </p>

                    <ul className="space-y-3">
                      {programme.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-3 text-[13px] font-medium text-[#34425E]"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF0A8] text-[#142D79]">
                            <span className="text-[11px] font-black">✓</span>
                          </span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* AVAILABILITY NOTE */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#E3E9F3] bg-white p-5 sm:p-6">
          <Clock3
            size={20}
            className="mt-1 shrink-0 text-[#2455B5]"
          />
          <p className="text-[13px] leading-7 text-[#65718A]">
            Programme availability, age eligibility, timings, course
            structure and current admissions may vary. Please contact
            Koustubha Kids Zone directly for the latest details.
          </p>
        </div>

        {/* BOTTOM ADMISSIONS CTA */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative mt-16 overflow-hidden rounded-2xl bg-[#FFF0A8] p-7 sm:mt-20 sm:p-10 lg:p-12"
        >
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-[#FFD447]/40" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-48 w-48 rounded-full bg-[#FFD447]/25 blur-2xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-[11px] font-extrabold uppercase tracking-[2.5px] text-[#2455B5]">
                Take the next step
              </span>

              <h3 className="heading-display mt-3 text-[30px] leading-tight text-[#142D79] sm:text-[40px]">
                Find the right beginning for your child.
              </h3>

              <p className="mt-4 max-w-xl text-[14px] leading-7 text-[#53617B]">
                Have questions about our programmes? Connect with us
                and take the first step towards your child's learning journey.
              </p>
            </div>

            <a
              href="#admissions"
              className="inline-flex min-h-[56px] w-full shrink-0 items-center justify-center gap-3 rounded-lg bg-[#142D79] px-7 py-4 text-[14px] font-bold text-white shadow-lg shadow-[#142D79]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#2455B5] sm:w-auto"
            >
              Enquire About Admissions
              <ArrowUpRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
