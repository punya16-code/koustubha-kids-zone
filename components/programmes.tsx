
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Clock3, GraduationCap, Users } from "lucide-react";

const programmes = [
  {
    number: "01",
    title: "Play Group",
    description: "An early learning environment for little ones beginning their educational journey.",
    category: "Early Years",
  },
  {
    number: "02",
    title: "Nursery",
    description: "A foundation for exploration, expression and the joy of learning.",
    category: "Early Years",
  },
  {
    number: "03",
    title: "Kindergarten I",
    description: "Encouraging curiosity and building confidence through foundational learning.",
    category: "Kindergarten",
  },
  {
    number: "04",
    title: "Kindergarten II",
    description: "Supporting children's growing independence and readiness for the next stage.",
    category: "Kindergarten",
  },
  {
    number: "05",
    title: "Day Care",
    description: "A dedicated space for children who need care and supervision during the day.",
    category: "Care",
  },
  {
    number: "06",
    title: "After School Activities",
    description: "Opportunities for children to explore interests beyond their regular classroom learning.",
    category: "Enrichment",
  },
  {
    number: "07",
    title: "NTT Classes",
    description: "A teacher-training programme listed in the institution's brochure.",
    category: "Training",
  },
  {
    number: "08",
    title: "Tuition",
    description: "Additional academic support as listed in the institution's brochure.",
    category: "Academic Support",
  },
];

const highlights = [
  {
    icon: BookOpen,
    title: "Learning with purpose",
    text: "A Montessori-based learning philosophy.",
  },
  {
    icon: Users,
    title: "Personal attention",
    text: "Small academic batches, as described in the brochure.",
  },
  {
    icon: GraduationCap,
    title: "Beyond textbooks",
    text: "Learning through creative and practical experiences.",
  },
];

export default function Programmes() {
  return (
    <section
      id="programmes"
      className="section-padding overflow-hidden bg-[#F7F9FD]"
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* LEFT INTRODUCTION */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-32 lg:h-fit"
          >
            <span className="section-label">
              Our Programmes
            </span>

            <h2 className="heading-display mt-5 text-[42px] leading-[1.12] text-[#142D79] sm:text-[52px] lg:text-[58px]">
              Every Stage.
              <br />
              <span className="text-[#2455B5]">
                A New Beginning.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-[16px] leading-[1.9] text-[#65718A] sm:text-[18px]">
              Every child grows at their own pace. Our range of programmes
              offers different learning and care experiences for children
              at various stages of their journey.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#DDE3EF] pt-8">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E9EFFB] text-[#2455B5]">
                      <Icon size={21} strokeWidth={1.8} />
                    </div>

                    <div>
                      <h3 className="text-[17px] font-bold text-[#172443]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-7 text-[#65718A]">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-10 rounded-2xl bg-[#142D79] p-6 text-white sm:p-8">
              <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-[#FFD447]">
                A learning philosophy
              </span>
              <p className="heading-display mt-3 text-[27px] leading-snug sm:text-[32px]">
                Helping children discover what they are capable of.
              </p>
            </div>
          </motion.div>

          {/* RIGHT PROGRAMME LIST */}
          <div className="border-t border-[#DDE3EF]">
            {programmes.map((programme, index) => (
              <motion.div
                key={programme.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.045 }}
                className="group grid grid-cols-[44px_1fr] gap-4 border-b border-[#DDE3EF] py-7 transition-all duration-300 hover:border-[#D7A900] sm:grid-cols-[58px_1fr] sm:gap-6 sm:py-9"
              >
                <span className="pt-1 text-[13px] font-bold tracking-wider text-[#9AA6BB]">
                  {programme.number}
                </span>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="heading-display text-[25px] leading-tight text-[#142D79] transition-colors duration-300 group-hover:text-[#2455B5] sm:text-[31px]">
                      {programme.title}
                    </h3>

                    <span className="rounded-full bg-[#EAF0FC] px-3 py-1 text-[10px] font-bold uppercase tracking-[1.3px] text-[#2455B5]">
                      {programme.category}
                    </span>
                  </div>

                  <p className="mt-3 max-w-xl text-[14px] leading-[1.8] text-[#65718A] sm:text-[16px]">
                    {programme.description}
                  </p>
                </div>
              </motion.div>
            ))}

            <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#E6EAF2] bg-white p-5">
              <Clock3
                size={19}
                className="mt-1 shrink-0 text-[#2455B5]"
              />
              <p className="text-[13px] leading-7 text-[#65718A]">
                Programme availability, age eligibility, timings and current
                admissions should be confirmed directly with Koustubha Kids Zone.
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-col items-start justify-between gap-7 rounded-2xl bg-[#FFF0A8] p-7 sm:p-10 lg:flex-row lg:items-center"
        >
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[2.5px] text-[#2455B5]">
              Take the next step
            </span>
            <h3 className="heading-display mt-3 text-[30px] leading-tight text-[#142D79] sm:text-[38px]">
              Find the right beginning for your child.
            </h3>
          </div>

          <a
            href="#admissions"
            className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-lg bg-[#142D79] px-7 py-4 text-[14px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#2455B5] sm:w-auto"
          >
            Enquire About Admissions
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
